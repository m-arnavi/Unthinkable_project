#!/usr/bin/env python3
"""
Product Database Generator
Creates a comprehensive database with 50+ products for Visual Product Matcher
"""

import json
import random
import numpy as np
from pathlib import Path

def generate_embeddings(product_id, dimension=512):
    """Generate realistic embeddings for products"""
    # Create base embedding with some variation
    base_embedding = [0.0] * dimension
    
    # Add product-specific features
    for i in range(min(20, dimension)):
        base_embedding[i] = (product_id + i) * 0.01 + random.uniform(-0.1, 0.1)
    
    # Normalize the embedding
    embedding_array = np.array(base_embedding)
    norm = np.linalg.norm(embedding_array)
    if norm > 0:
        normalized = embedding_array / norm
    else:
        normalized = embedding_array
    
    return normalized.tolist()

def create_product_database():
    """Create comprehensive product database"""
    
    products = []
    product_id = 1
    
    # Footwear Category
    footwear_products = [
        {"name": "Nike Air Max 270", "brand": "Nike", "price": 129.99, "description": "Comfortable running shoes with Air Max technology"},
        {"name": "Adidas Ultraboost 22", "brand": "Adidas", "price": 179.99, "description": "Premium running shoes with Boost midsole technology"},
        {"name": "Converse Chuck Taylor All Star", "brand": "Converse", "price": 59.99, "description": "Classic canvas sneakers for everyday wear"},
        {"name": "Vans Old Skool", "brand": "Vans", "price": 64.99, "description": "Iconic skate shoes with side stripe design"},
        {"name": "New Balance 990v5", "brand": "New Balance", "price": 184.99, "description": "Made in USA premium running shoes"},
        {"name": "Puma RS-X", "brand": "Puma", "price": 109.99, "description": "Retro-inspired chunky sneakers"},
        {"name": "Reebok Classic Leather", "brand": "Reebok", "price": 74.99, "description": "Timeless leather sneakers"},
        {"name": "ASICS Gel-Kayano 28", "brand": "ASICS", "price": 159.99, "description": "Professional stability running shoes"},
        {"name": "Brooks Ghost 14", "brand": "Brooks", "price": 129.99, "description": "Neutral running shoes with DNA LOFT"},
        {"name": "Hoka Clifton 8", "brand": "Hoka", "price": 129.99, "description": "Lightweight maximalist running shoes"}
    ]
    
    for product in footwear_products:
        products.append({
            "id": product_id,
            "name": product["name"],
            "category": "Footwear",
            "image_url": f"https://picsum.photos/seed/{product['name'].lower().replace(' ', '-')}/400/400",
            "price": product["price"],
            "description": product["description"],
            "brand": product["brand"],
            "embedding": generate_embeddings(product_id)
        })
        product_id += 1
    
    # Electronics Category
    electronics_products = [
        {"name": "Apple iPhone 15 Pro", "brand": "Apple", "price": 999.99, "description": "Latest iPhone with A17 Pro chip and titanium design"},
        {"name": "Samsung Galaxy S24", "brand": "Samsung", "price": 899.99, "description": "Android flagship with AI features and S Pen"},
        {"name": "MacBook Pro 14-inch", "brand": "Apple", "price": 1999.99, "description": "Professional laptop with M3 Pro chip"},
        {"name": "Sony WH-1000XM5", "brand": "Sony", "price": 399.99, "description": "Premium noise-canceling headphones"},
        {"name": "iPad Air 5th Gen", "brand": "Apple", "price": 599.99, "description": "Versatile tablet with M1 chip"},
        {"name": "Samsung QLED 4K TV", "brand": "Samsung", "price": 1299.99, "description": "65-inch smart TV with Quantum HDR"},
        {"name": "Nintendo Switch OLED", "brand": "Nintendo", "price": 349.99, "description": "Gaming console with 7-inch OLED screen"},
        {"name": "DJI Mini 3 Pro", "brand": "DJI", "price": 759.99, "description": "Compact drone with 4K camera"},
        {"name": "GoPro Hero 11", "brand": "GoPro", "price": 499.99, "description": "Action camera with 5.3K video"},
        {"name": "Bose QuietComfort 45", "brand": "Bose", "price": 329.99, "description": "Comfortable noise-canceling headphones"}
    ]
    
    for product in electronics_products:
        products.append({
            "id": product_id,
            "name": product["name"],
            "category": "Electronics",
            "image_url": f"https://picsum.photos/seed/{product['name'].lower().replace(' ', '-')}/400/400",
            "price": product["price"],
            "description": product["description"],
            "brand": product["brand"],
            "embedding": generate_embeddings(product_id)
        })
        product_id += 1
    
    # Clothing Category
    clothing_products = [
        {"name": "Levi's 501 Original Jeans", "brand": "Levi's", "price": 89.99, "description": "Classic straight-fit jeans in authentic denim"},
        {"name": "Uniqlo Ultra Light Down Jacket", "brand": "Uniqlo", "price": 69.99, "description": "Lightweight, packable down jacket for all seasons"},
        {"name": "Patagonia Better Sweater", "brand": "Patagonia", "price": 139.99, "description": "Sustainable fleece sweater made from recycled materials"},
        {"name": "North Face Denali Jacket", "brand": "The North Face", "price": 199.99, "description": "Warm fleece jacket for outdoor adventures"},
        {"name": "Lululemon Align Leggings", "brand": "Lululemon", "price": 98.99, "description": "Buttery-soft yoga pants with 4-way stretch"},
        {"name": "H&M Basic T-Shirt", "brand": "H&M", "price": 19.99, "description": "Comfortable cotton t-shirt in various colors"},
        {"name": "Zara Blazer Jacket", "brand": "Zara", "price": 89.99, "description": "Professional blazer for office wear"},
        {"name": "Gap Hooded Sweatshirt", "brand": "Gap", "price": 49.99, "description": "Cozy hoodie with kangaroo pocket"},
        {"name": "Forever 21 Summer Dress", "brand": "Forever 21", "price": 29.99, "description": "Floral print dress perfect for summer"},
        {"name": "American Eagle Skinny Jeans", "brand": "American Eagle", "price": 59.99, "description": "Comfortable stretch denim jeans"}
    ]
    
    for product in clothing_products:
        products.append({
            "id": product_id,
            "name": product["name"],
            "category": "Clothing",
            "image_url": f"https://picsum.photos/seed/{product['name'].lower().replace(' ', '-')}/400/400",
            "price": product["price"],
            "description": product["description"],
            "brand": product["brand"],
            "embedding": generate_embeddings(product_id)
        })
        product_id += 1
    
    # Home & Garden Category
    home_products = [
        {"name": "IKEA MALM Bed Frame", "brand": "IKEA", "price": 199.99, "description": "Modern platform bed frame with storage drawers"},
        {"name": "Philips Hue Smart Bulb", "brand": "Philips", "price": 49.99, "description": "WiFi-enabled smart bulb with 16 million colors"},
        {"name": "Dyson V15 Detect", "brand": "Dyson", "price": 699.99, "description": "Cordless vacuum with laser dust detection"},
        {"name": "KitchenAid Stand Mixer", "brand": "KitchenAid", "price": 399.99, "description": "Professional stand mixer for baking"},
        {"name": "Cuisinart Food Processor", "brand": "Cuisinart", "price": 89.99, "description": "14-cup food processor with multiple blades"},
        {"name": "Le Creuset Dutch Oven", "brand": "Le Creuset", "price": 349.99, "description": "Enameled cast iron cooking pot"},
        {"name": "Vitamix 5200 Blender", "brand": "Vitamix", "price": 449.99, "description": "Professional-grade blender for smoothies"},
        {"name": "Breville Espresso Machine", "brand": "Breville", "price": 699.99, "description": "Semi-automatic espresso machine"},
        {"name": "Instant Pot Duo", "brand": "Instant Pot", "price": 99.99, "description": "7-in-1 electric pressure cooker"},
        {"name": "Ninja Foodi Grill", "brand": "Ninja", "price": 199.99, "description": "Indoor grill with air fryer function"}
    ]
    
    for product in home_products:
        products.append({
            "id": product_id,
            "name": product["name"],
            "category": "Home & Garden",
            "image_url": f"https://picsum.photos/seed/{product['name'].lower().replace(' ', '-')}/400/400",
            "price": product["price"],
            "description": product["description"],
            "brand": product["brand"],
            "embedding": generate_embeddings(product_id)
        })
        product_id += 1
    
    # Sports & Outdoors Category
    sports_products = [
        {"name": "Wilson Pro Staff Tennis Racket", "brand": "Wilson", "price": 249.99, "description": "Professional tennis racket used by top players"},
        {"name": "Nike Dri-FIT Training Shorts", "brand": "Nike", "price": 34.99, "description": "Moisture-wicking athletic shorts for workouts"},
        {"name": "Under Armour Tech T-Shirt", "brand": "Under Armour", "price": 29.99, "description": "Lightweight performance t-shirt"},
        {"name": "Adidas Predator Soccer Cleats", "brand": "Adidas", "price": 199.99, "description": "Professional soccer cleats with control frame"},
        {"name": "Spalding NBA Basketball", "brand": "Spalding", "price": 69.99, "description": "Official NBA game basketball"},
        {"name": "Callaway Golf Driver", "brand": "Callaway", "price": 499.99, "description": "Forgiving driver with AI-designed face"},
        {"name": "Columbia Hiking Boots", "brand": "Columbia", "price": 149.99, "description": "Waterproof hiking boots for trails"},
        {"name": "Yeti Rambler Tumbler", "brand": "Yeti", "price": 39.99, "description": "Insulated tumbler keeps drinks cold"},
        {"name": "Patagonia Backpack", "brand": "Patagonia", "price": 89.99, "description": "Durable daypack for outdoor adventures"},
        {"name": "Black Diamond Climbing Harness", "brand": "Black Diamond", "price": 79.99, "description": "Comfortable climbing harness for safety"}
    ]
    
    for product in sports_products:
        products.append({
            "id": product_id,
            "name": product["name"],
            "category": "Sports & Outdoors",
            "image_url": f"https://picsum.photos/seed/{product['name'].lower().replace(' ', '-')}/400/400",
            "price": product["price"],
            "description": product["description"],
            "brand": product["brand"],
            "embedding": generate_embeddings(product_id)
        })
        product_id += 1
    
    return products

def main():
    """Generate and save the product database"""
    print("🚀 Generating Product Database...")
    
    # Create products
    products = create_product_database()
    
    # Save to file
    output_file = Path("data/products.json")
    output_file.parent.mkdir(exist_ok=True)
    
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(products, f, indent=2, ensure_ascii=False)
    
    print(f"✅ Generated {len(products)} products!")
    print(f"📁 Saved to: {output_file.absolute()}")
    
    # Show summary
    categories = {}
    for product in products:
        cat = product['category']
        categories[cat] = categories.get(cat, 0) + 1
    
    print("\n📊 Product Distribution:")
    for category, count in categories.items():
        print(f"   {category}: {count} products")
    
    print("\n🎯 Database ready for Visual Product Matcher!")

if __name__ == "__main__":
    main()
