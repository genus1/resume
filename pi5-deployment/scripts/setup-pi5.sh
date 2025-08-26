#!/bin/bash
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"
}

warn() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING: $1${NC}"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR: $1${NC}"
    exit 1
}

# Check if running on Raspberry Pi
check_raspberry_pi() {
    if ! grep -q "Raspberry Pi" /proc/cpuinfo; then
        error "This script is designed for Raspberry Pi. Detected system: $(uname -a)"
    fi
    log "✅ Raspberry Pi detected"
}

# Check Ubuntu version
check_ubuntu() {
    if ! lsb_release -d | grep -q "Ubuntu 24"; then
        warn "This script is optimized for Ubuntu 24. Detected: $(lsb_release -d)"
        read -p "Continue anyway? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
    log "✅ Ubuntu system detected"
}

# Update system
update_system() {
    log "📦 Updating system packages..."
    sudo apt update && sudo apt upgrade -y
    sudo apt autoremove -y
    log "✅ System updated"
}

# Install Docker
install_docker() {
    log "🐳 Installing Docker..."
    
    # Remove old versions
    sudo apt remove -y docker docker-engine docker.io containerd runc 2>/dev/null || true
    
    # Install prerequisites
    sudo apt install -y ca-certificates curl gnupg lsb-release
    
    # Add Docker's official GPG key
    sudo mkdir -p /etc/apt/keyrings
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
    
    # Set up repository
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
    
    # Install Docker Engine
    sudo apt update
    sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
    
    # Add user to docker group
    sudo usermod -aG docker $USER
    
    # Enable Docker service
    sudo systemctl enable docker
    sudo systemctl start docker
    
    log "✅ Docker installed successfully"
}

# Install Docker Compose
install_docker_compose() {
    log "📝 Installing Docker Compose..."
    
    # Docker Compose is included with Docker Desktop, but let's ensure we have the latest
    DOCKER_COMPOSE_VERSION=$(curl -s https://api.github.com/repos/docker/compose/releases/latest | grep 'tag_name' | cut -d'"' -f4)
    sudo curl -L "https://github.com/docker/compose/releases/download/$DOCKER_COMPOSE_VERSION/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    
    log "✅ Docker Compose installed: $DOCKER_COMPOSE_VERSION"
}

# Install additional tools
install_tools() {
    log "🛠️ Installing additional tools..."
    
    sudo apt install -y \
        git \
        curl \
        wget \
        nano \
        htop \
        ufw \
        fail2ban \
        logrotate \
        rsync \
        certbot \
        python3-certbot-nginx
    
    log "✅ Additional tools installed"
}

# Configure firewall
setup_firewall() {
    log "🔥 Configuring UFW firewall..."
    
    # Reset UFW to defaults
    sudo ufw --force reset
    
    # Default policies
    sudo ufw default deny incoming
    sudo ufw default allow outgoing
    
    # Allow SSH (be careful!)
    sudo ufw allow ssh
    
    # Allow HTTP and HTTPS
    sudo ufw allow 80
    sudo ufw allow 443
    
    # Allow MongoDB (only from localhost)
    sudo ufw allow from 127.0.0.1 to any port 27017
    
    # Enable UFW
    sudo ufw --force enable
    
    log "✅ Firewall configured"
}

# Setup fail2ban
setup_fail2ban() {
    log "🛡️ Configuring Fail2Ban..."
    
    sudo tee /etc/fail2ban/jail.local > /dev/null <<EOF
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 5

[sshd]
enabled = true

[nginx-http-auth]
enabled = true

[nginx-limit-req]
enabled = true
port = http,https
filter = nginx-limit-req
logpath = /var/log/nginx/error.log

[nginx-botsearch]
enabled = true
port = http,https
filter = nginx-botsearch
logpath = /var/log/nginx/access.log
EOF

    sudo systemctl enable fail2ban
    sudo systemctl start fail2ban
    
    log "✅ Fail2Ban configured"
}

# Create deployment directory
create_deployment_dir() {
    log "📁 Creating deployment directory..."
    
    DEPLOY_DIR="/opt/portfolio"
    sudo mkdir -p $DEPLOY_DIR
    sudo chown $USER:$USER $DEPLOY_DIR
    
    log "✅ Deployment directory created: $DEPLOY_DIR"
    echo "DEPLOY_DIR=$DEPLOY_DIR" >> ~/.bashrc
}

# Setup systemd service for auto-start
setup_systemd_service() {
    log "⚙️ Creating systemd service..."
    
    sudo tee /etc/systemd/system/portfolio.service > /dev/null <<EOF
[Unit]
Description=Roger Johnsrud Portfolio Website
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=true
WorkingDirectory=/opt/portfolio
ExecStart=/usr/local/bin/docker-compose up -d
ExecStop=/usr/local/bin/docker-compose down
TimeoutStartSec=0
User=$USER
Group=docker

[Install]
WantedBy=multi-user.target
EOF

    sudo systemctl daemon-reload
    sudo systemctl enable portfolio.service
    
    log "✅ Systemd service created"
}

# Setup log rotation
setup_log_rotation() {
    log "📋 Setting up log rotation..."
    
    sudo tee /etc/logrotate.d/portfolio > /dev/null <<EOF
/opt/portfolio/logs/*.log {
    daily
    missingok
    rotate 30
    compress
    delaycompress
    notifempty
    create 644 $USER $USER
    postrotate
        docker-compose -f /opt/portfolio/docker-compose.yml restart nginx
    endscript
}
EOF

    log "✅ Log rotation configured"
}

# Setup backup script
setup_backup() {
    log "💾 Setting up backup system..."
    
    mkdir -p /opt/portfolio/backups
    
    sudo tee /opt/portfolio/scripts/backup.sh > /dev/null <<'EOF'
#!/bin/bash
BACKUP_DIR="/opt/portfolio/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/portfolio_backup_$DATE.tar.gz"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Backup MongoDB
docker-compose exec -T mongodb mongodump --archive=/tmp/mongo_backup_$DATE.gz --gzip
docker cp portfolio_mongodb:/tmp/mongo_backup_$DATE.gz $BACKUP_DIR/

# Backup application data
tar -czf $BACKUP_FILE \
    --exclude='node_modules' \
    --exclude='.git' \
    --exclude='backups' \
    /opt/portfolio/

# Keep only last 30 days of backups
find $BACKUP_DIR -name "*.tar.gz" -mtime +30 -delete
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete

echo "Backup completed: $BACKUP_FILE"
EOF

    chmod +x /opt/portfolio/scripts/backup.sh
    
    # Add to crontab
    (crontab -l 2>/dev/null; echo "0 2 * * * /opt/portfolio/scripts/backup.sh") | crontab -
    
    log "✅ Backup system configured"
}

# Performance tuning for Raspberry Pi 5
optimize_performance() {
    log "⚡ Optimizing performance for Raspberry Pi 5..."
    
    # Increase GPU memory split
    echo "gpu_mem=128" | sudo tee -a /boot/firmware/config.txt
    
    # Optimize memory management
    echo "vm.swappiness=10" | sudo tee -a /etc/sysctl.conf
    echo "vm.vfs_cache_pressure=50" | sudo tee -a /etc/sysctl.conf
    
    # Docker daemon optimization
    sudo tee /etc/docker/daemon.json > /dev/null <<EOF
{
    "log-driver": "json-file",
    "log-opts": {
        "max-size": "10m",
        "max-file": "3"
    },
    "storage-driver": "overlay2"
}
EOF

    log "✅ Performance optimizations applied"
}

# Main installation function
main() {
    log "🍓 Starting Raspberry Pi 5 Portfolio Setup"
    log "=========================================="
    
    check_raspberry_pi
    check_ubuntu
    
    log "📋 This script will install:"
    log "  • Docker & Docker Compose"
    log "  • Security tools (UFW, Fail2Ban)"
    log "  • Monitoring tools"
    log "  • Backup system"
    log "  • Performance optimizations"
    echo
    
    read -p "Continue with installation? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        log "Installation cancelled"
        exit 0
    fi
    
    update_system
    install_docker
    install_docker_compose
    install_tools
    setup_firewall
    setup_fail2ban
    create_deployment_dir
    setup_systemd_service
    setup_log_rotation
    setup_backup
    optimize_performance
    
    log "🎉 Raspberry Pi 5 setup completed successfully!"
    log "=============================================="
    log "📝 Next steps:"
    log "  1. Reboot your Pi: sudo reboot"
    log "  2. Copy your portfolio code to /opt/portfolio"
    log "  3. Configure your .env file"
    log "  4. Run: cd /opt/portfolio && docker-compose up -d"
    log "  5. Setup your domain DNS to point to your Pi's IP"
    log "  6. Run SSL certificate setup"
    echo
    warn "🔐 Important: Change default passwords and configure SSH keys!"
    warn "🌐 Don't forget to configure port forwarding on your router (80, 443)"
}

# Run main function
main "$@"