// Products page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    // Product image gallery
    initializeImageGallery();
    
    // Product tabs
    initializeProductTabs();
    
    // Quantity selector
    initializeQuantitySelector();
    
    // Color selector
    initializeColorSelector();
    
    // Filter functionality
    initializeProductFilter();
    
    // Add to cart functionality
    initializeAddToCart();
    
    // Notify me buttons
    initializeNotifyButtons();
});

// Image Gallery
function initializeImageGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-product-image');
    
    if (thumbnails.length && mainImage) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                // Remove active class from all thumbnails
                thumbnails.forEach(t => t.classList.remove('active'));
                
                // Add active class to clicked thumbnail
                this.classList.add('active');
                
                // Change main image
                const newImageSrc = this.dataset.main;
                if (newImageSrc) {
                    mainImage.src = newImageSrc;
                    mainImage.alt = this.alt;
                }
            });
        });
    }
}

// Product Tabs
function initializeProductTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
}

// Quantity Selector
function initializeQuantitySelector() {
    const quantityInput = document.getElementById('quantity');
    const minusBtn = document.getElementById('qty-minus');
    const plusBtn = document.getElementById('qty-plus');
    
    if (quantityInput && minusBtn && plusBtn) {
        minusBtn.addEventListener('click', function() {
            let currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
                updatePrice();
            }
        });
        
        plusBtn.addEventListener('click', function() {
            let currentValue = parseInt(quantityInput.value);
            if (currentValue < 5) { // Max quantity limit
                quantityInput.value = currentValue + 1;
                updatePrice();
            }
        });
        
        quantityInput.addEventListener('change', function() {
            let value = parseInt(this.value);
            if (isNaN(value) || value < 1) {
                this.value = 1;
            } else if (value > 5) {
                this.value = 5;
            }
            updatePrice();
        });
    }
}

// Update price based on quantity
function updatePrice() {
    const quantityInput = document.getElementById('quantity');
    const currentPriceElement = document.querySelector('.current-price');
    
    if (quantityInput && currentPriceElement) {
        const basePrice = 2499; // Base price of the product
        const quantity = parseInt(quantityInput.value);
        const totalPrice = basePrice * quantity;
        
        currentPriceElement.textContent = `₹${totalPrice.toLocaleString()}`;
    }
}

// Color Selector
function initializeColorSelector() {
    const colorSwatches = document.querySelectorAll('.color-swatch');
    
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', function() {
            // Remove active class from all swatches
            colorSwatches.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked swatch
            this.classList.add('active');
            
            // Update product images based on color
            const selectedColor = this.dataset.color;
            updateProductImages(selectedColor);
        });
    });
}

// Update product images based on selected color
function updateProductImages(color) {
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // This would typically load different images based on color
    // For now, we'll just log the selection
    console.log('Selected color:', color);
    
    // In a real application, you would update image sources here
    // mainImage.src = `images/hair-clip-${color}-main.jpg`;
}

// Product Filter
function initializeProductFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterCategory = this.dataset.category;
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter products
            filterProducts(filterCategory, productCards);
        });
    });
}

// Filter products based on category
function filterProducts(category, productCards) {
    productCards.forEach(card => {
        const cardCategory = card.dataset.category;
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

// Add to Cart functionality
function initializeAddToCart() {
    const addToCartBtn = document.querySelector('.add-to-cart');
    const buyNowBtn = document.querySelector('.buy-now');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const productId = this.dataset.productId;
            const selectedColor = document.querySelector('.color-swatch.active')?.dataset.color || 'rose-gold';
            const quantity = parseInt(document.getElementById('quantity')?.value || 1);
            
            const product = {
                id: productId,
                name: 'HerAura Safety Hair Clip',
                price: 2499,
                color: selectedColor,
                quantity: quantity,
                image: 'images/hair-clip-main.jpg'
            };
            
            // Add to cart (using the function from script.js)
            if (typeof addToCart === 'function') {
                addToCart(product);
            } else {
                // Fallback if main script not loaded
                console.log('Product added to cart:', product);
                showNotification('Product added to cart!');
            }
        });
    }
    
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            // Simulate immediate purchase
            showNotification('Redirecting to checkout...', 'info');
            
            // In a real application, this would redirect to checkout
            setTimeout(() => {
                console.log('Redirecting to checkout page');
            }, 1500);
        });
    }
}

// Notify Me buttons for coming soon products
function initializeNotifyButtons() {
    const notifyBtns = document.querySelectorAll('.notify-btn');
    
    notifyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Show a modal or form to collect email for notifications
            const productName = this.closest('.product-card').querySelector('h3').textContent;
            
            const email = prompt(`Enter your email to be notified when ${productName} is available:`);
            
            if (email && validateEmail(email)) {
                // Simulate API call
                showNotification(`Thank you! We'll notify you when ${productName} is available.`);
                
                // Change button text temporarily
                const originalText = this.textContent;
                this.textContent = 'Subscribed!';
                this.disabled = true;
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.disabled = false;
                }, 3000);
            } else if (email) {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    });
}

// Review helpful button functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('helpful-btn') || e.target.closest('.helpful-btn')) {
        const btn = e.target.classList.contains('helpful-btn') ? e.target : e.target.closest('.helpful-btn');
        
        // Extract current count
        const text = btn.textContent;
        const countMatch = text.match(/\((\d+)\)/);
        let count = countMatch ? parseInt(countMatch[1]) : 0;
        
        // Increment count
        count++;
        
        // Update button text
        btn.innerHTML = `<i class="fas fa-thumbs-up"></i> Helpful (${count})`;
        
        // Disable button to prevent multiple clicks
        btn.disabled = true;
        btn.style.opacity = '0.6';
        
        showNotification('Thank you for your feedback!');
    }
});

// Video placeholder click handler
document.addEventListener('click', function(e) {
    if (e.target.closest('.video-placeholder')) {
        // Simulate video modal opening
        showNotification('Video player will open here in the full version.', 'info');
        
        // In a real application, you would open a video modal or redirect
        console.log('Opening setup tutorial video');
    }
});

// Enhanced product card hover effects
function initializeProductCardEffects() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add subtle animation or effect
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px)';
        });
    });
}

// Initialize card effects
initializeProductCardEffects();

// Comparison table responsive behavior
function initializeComparisonTable() {
    const table = document.querySelector('.comparison-table');
    const wrapper = document.querySelector('.comparison-table-wrapper');
    
    if (table && wrapper) {
        // Add scroll indicators for mobile
        function updateScrollIndicators() {
            const isScrollable = table.scrollWidth > wrapper.clientWidth;
            
            if (isScrollable) {
                wrapper.classList.add('scrollable');
                
                // Add scroll hint
                if (!wrapper.querySelector('.scroll-hint')) {
                    const hint = document.createElement('div');
                    hint.className = 'scroll-hint';
                    hint.textContent = '← Scroll to see more →';
                    hint.style.cssText = `
                        text-align: center;
                        padding: 10px;
                        color: var(--text-light);
                        font-size: 12px;
                        background: var(--bg-secondary);
                    `;
                    wrapper.parentNode.insertBefore(hint, wrapper.nextSibling);
                }
            }
        }
        
        updateScrollIndicators();
        window.addEventListener('resize', updateScrollIndicators);
    }
}

initializeComparisonTable();

// Smooth scroll to specifications when "Learn More" is clicked
document.addEventListener('click', function(e) {
    if (e.target.textContent === 'Learn More' && e.target.href && e.target.href.includes('products.html')) {
        e.preventDefault();
        
        // If we're already on products page, scroll to specifications
        if (window.location.pathname.includes('products.html')) {
            const specificationsSection = document.querySelector('.product-specifications');
            if (specificationsSection) {
                specificationsSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Otherwise, navigate to products page
            window.location.href = 'products.html#specifications';
        }
    }
});

// Handle hash navigation (for links like products.html#specifications)
if (window.location.hash) {
    window.addEventListener('load', function() {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }
    });
}

// Product zoom functionality (for main product image)
function initializeImageZoom() {
    const mainImage = document.getElementById('main-product-image');
    
    if (mainImage) {
        mainImage.addEventListener('click', function() {
            // Create zoom overlay
            const overlay = document.createElement('div');
            overlay.className = 'image-zoom-overlay';
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                cursor: zoom-out;
            `;
            
            const zoomedImage = document.createElement('img');
            zoomedImage.src = this.src;
            zoomedImage.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                border-radius: var(--border-radius);
            `;
            
            overlay.appendChild(zoomedImage);
            document.body.appendChild(overlay);
            
            // Close on click
            overlay.addEventListener('click', function() {
                document.body.removeChild(overlay);
            });
            
            // Close on escape key
            const escapeHandler = (e) => {
                if (e.key === 'Escape') {
                    document.body.removeChild(overlay);
                    document.removeEventListener('keydown', escapeHandler);
                }
            };
            document.addEventListener('keydown', escapeHandler);
        });
        
        // Add zoom cursor
        mainImage.style.cursor = 'zoom-in';
    }
}

initializeImageZoom();

// Wishlist functionality
function initializeWishlist() {
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const isWishlisted = this.classList.contains('wishlisted');
            const productId = this.dataset.productId;
            
            if (isWishlisted) {
                // Remove from wishlist
                this.classList.remove('wishlisted');
                this.innerHTML = '<i class="far fa-heart"></i>';
                showNotification('Removed from wishlist');
            } else {
                // Add to wishlist
                this.classList.add('wishlisted');
                this.innerHTML = '<i class="fas fa-heart"></i>';
                showNotification('Added to wishlist');
            }
            
            // Store in localStorage
            let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
            if (isWishlisted) {
                wishlist = wishlist.filter(id => id !== productId);
            } else {
                wishlist.push(productId);
            }
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
        });
    });
}

// Load wishlist state
function loadWishlistState() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const productId = btn.dataset.productId;
        if (wishlist.includes(productId)) {
            btn.classList.add('wishlisted');
            btn.innerHTML = '<i class="fas fa-heart"></i>';
        }
    });
}

// Initialize wishlist
initializeWishlist();
loadWishlistState();
