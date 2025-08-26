#!/bin/bash
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
DEPLOY_DIR="/opt/portfolio"
BACKUP_DIR="$DEPLOY_DIR/backups"
PROJECT_NAME="portfolio"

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

# Check if .env file exists
check_env_file() {
    if [ ! -f "$DEPLOY_DIR/.env" ]; then
        error ".env file not found. Please copy .env.example to .env and configure it."
    fi
    log "✅ .env file found"
}

# Check Docker installation
check_docker() {
    if ! command -v docker &> /dev/null; then
        error "Docker not installed. Please run setup-pi5.sh first."
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        error "Docker Compose not installed. Please run setup-pi5.sh first."
    fi
    
    log "✅ Docker and Docker Compose are installed"
}

# Create backup before deployment
create_backup() {
    log "💾 Creating backup before deployment..."
    
    mkdir -p $BACKUP_DIR
    BACKUP_FILE="$BACKUP_DIR/pre_deploy_$(date +%Y%m%d_%H%M%S).tar.gz"
    
    # Backup current deployment if it exists
    if [ -d "$DEPLOY_DIR/frontend" ] || [ -d "$DEPLOY_DIR/backend" ]; then
        tar -czf $BACKUP_FILE \
            --exclude='node_modules' \
            --exclude='.git' \
            --exclude='backups' \
            --exclude='ssl' \
            $DEPLOY_DIR/ 2>/dev/null || true
        log "✅ Backup created: $BACKUP_FILE"
    else
        log "ℹ️ No existing deployment to backup"
    fi
}

# Copy application files
copy_files() {
    log "📂 Copying application files..."
    
    # Copy backend files
    if [ -d "$DEPLOY_DIR/../backend" ]; then
        rsync -av --delete \
            --exclude='__pycache__' \
            --exclude='*.pyc' \
            --exclude='.pytest_cache' \
            "$DEPLOY_DIR/../backend/" "$DEPLOY_DIR/backend/"
    else
        error "Backend directory not found"
    fi
    
    # Copy frontend files
    if [ -d "$DEPLOY_DIR/../frontend" ]; then
        rsync -av --delete \
            --exclude='node_modules' \
            --exclude='build' \
            --exclude='.eslintcache' \
            "$DEPLOY_DIR/../frontend/" "$DEPLOY_DIR/frontend/"
    else
        error "Frontend directory not found"
    fi
    
    log "✅ Application files copied"
}

# Build and start services
deploy_services() {
    log "🚀 Building and starting services..."
    
    cd $DEPLOY_DIR
    
    # Stop existing services
    docker-compose down || true
    
    # Build images
    docker-compose build --no-cache
    
    # Start services
    docker-compose up -d
    
    log "✅ Services started"
}

# Health check
health_check() {
    log "🏥 Performing health checks..."
    
    # Wait for services to start
    sleep 30
    
    # Check backend health
    for i in {1..5}; do
        if curl -f http://localhost:8001/api/ > /dev/null 2>&1; then
            log "✅ Backend health check passed"
            break
        else
            if [ $i -eq 5 ]; then
                error "Backend health check failed after 5 attempts"
            fi
            warn "Backend not ready, attempt $i/5, waiting 10s..."
            sleep 10
        fi
    done
    
    # Check frontend health
    for i in {1..5}; do
        if curl -f http://localhost:3000/ > /dev/null 2>&1; then
            log "✅ Frontend health check passed"
            break
        else
            if [ $i -eq 5 ]; then
                error "Frontend health check failed after 5 attempts"
            fi
            warn "Frontend not ready, attempt $i/5, waiting 10s..."
            sleep 10
        fi
    done
    
    # Check nginx health
    for i in {1..5}; do
        if curl -f http://localhost/health > /dev/null 2>&1; then
            log "✅ Nginx health check passed"
            break
        else
            if [ $i -eq 5 ]; then
                error "Nginx health check failed after 5 attempts"
            fi
            warn "Nginx not ready, attempt $i/5, waiting 10s..."
            sleep 10
        fi
    done
}

# Show deployment status
show_status() {
    log "📊 Deployment Status"
    log "==================="
    
    cd $DEPLOY_DIR
    docker-compose ps
    
    echo
    log "🌐 Access URLs:"
    log "  • Local: http://localhost"
    log "  • Backend API: http://localhost:8001/api/"
    
    if [ -f "$DEPLOY_DIR/.env" ]; then
        DOMAIN=$(grep DOMAIN_NAME $DEPLOY_DIR/.env | cut -d'=' -f2)
        if [ ! -z "$DOMAIN" ]; then
            log "  • Production: https://$DOMAIN"
        fi
    fi
    
    echo
    log "📋 Next Steps:"
    log "  1. Test the application: curl http://localhost"
    log "  2. Setup SSL certificates if using domain"
    log "  3. Configure DNS to point to your Pi's IP"
    log "  4. Setup monitoring and alerts"
}

# Setup SSL certificates
setup_ssl() {
    log "🔐 Setting up SSL certificates..."
    
    cd $DEPLOY_DIR
    
    # Check if domain is configured
    if [ -f ".env" ]; then
        DOMAIN=$(grep DOMAIN_NAME .env | cut -d'=' -f2)
        EMAIL=$(grep SSL_EMAIL .env | cut -d'=' -f2)
        
        if [ -z "$DOMAIN" ] || [ "$DOMAIN" = "your-domain.com" ]; then
            warn "Domain not configured in .env file. Skipping SSL setup."
            return
        fi
        
        # Update nginx config with actual domain
        sed -i "s/your-domain.com/$DOMAIN/g" nginx/sites/portfolio.conf
        
        # Restart nginx to load new config
        docker-compose restart nginx
        
        # Request certificate
        docker-compose run --rm certbot || warn "SSL certificate request failed"
        
        # Restart nginx with SSL
        docker-compose restart nginx
        
        log "✅ SSL setup completed"
    fi
}

# Cleanup old Docker resources
cleanup() {
    log "🧹 Cleaning up old Docker resources..."
    
    # Remove unused images
    docker image prune -f || true
    
    # Remove unused volumes
    docker volume prune -f || true
    
    # Remove unused networks
    docker network prune -f || true
    
    log "✅ Cleanup completed"
}

# Main deployment function
main() {
    log "🍓 Starting Portfolio Deployment on Raspberry Pi 5"
    log "=================================================="
    
    check_env_file
    check_docker
    create_backup
    copy_files
    deploy_services
    health_check
    show_status
    cleanup
    
    # Ask about SSL setup
    echo
    read -p "Setup SSL certificates now? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        setup_ssl
    fi
    
    log "🎉 Deployment completed successfully!"
    log "===================================="
}

# Handle script arguments
case "${1:-deploy}" in
    "deploy")
        main
        ;;
    "backup")
        create_backup
        ;;
    "ssl")
        setup_ssl
        ;;
    "status")
        show_status
        ;;
    "cleanup")
        cleanup
        ;;
    *)
        echo "Usage: $0 [deploy|backup|ssl|status|cleanup]"
        echo "  deploy  - Full deployment (default)"
        echo "  backup  - Create backup only"
        echo "  ssl     - Setup SSL certificates"
        echo "  status  - Show deployment status"
        echo "  cleanup - Clean up Docker resources"
        exit 1
        ;;
esac