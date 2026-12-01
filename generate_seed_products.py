import json
import random

categories = ["Water Purifier (RO)", "Water Dispenser", "Water Pump", "Filter Cartridge", "Spare Parts"]
brands = ["Aquagard", "PureFlow", "HydroClean", "PurePulse", "AquaShield", "CrystalClear"]

products = []
images = [
    "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500",
    "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500",
    "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=500",
    "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=500",
]

for i in range(1, 55):
    cat = random.choice(categories)
    name = f"{random.choice(brands)} {cat} Model-{i:03d}"
    retail_price = random.randint(1500, 25000)
    wholesale_price = int(retail_price * 0.75)  # 25% cheaper for dealers
    
    product = {
        "id": f"prod_{i:03d}",
        "name": name,
        "category": cat,
        "price": retail_price,
        "wholesalePrice": wholesale_price,
        "image": random.choice(images),
        "description": f"High quality {cat.lower()} with advanced filtration technology and 1-year warranty.",
        "stock": random.randint(20, 200)
    }
    products.append(product)

with open("/root/SoftwareDeveloperHiring-_Rakha/products_seed.json", "w") as f:
    json.dump(products, f, indent=2)

print(f"Generated {len(products)} products successfully.")
