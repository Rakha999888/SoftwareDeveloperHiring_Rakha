import os
import requests
import json
import random

# Mock AI Automation script for Califnco AI Poster (n8n companion script)
print("=== Califnco AI Automation Poster Script ===")

products = [
    {"name": "AquaShield RO Model-001", "category": "Water Purifier (RO)", "price": "₹18,500"},
    {"name": "PureClean Dispenser Model-012", "category": "Water Dispenser", "price": "₹9,200"},
    {"name": "HydroClean UV Filter X-5", "category": "Filter Cartridge", "price": "₹3,400"}
]

selected_product = random.choice(products)

# Simulated AI Caption Generation
caption = f"💧 Pure water, healthy life! Introducing the all-new {selected_product['name']} ({selected_product['category']}). Available now for just {selected_product['price']}. Order today via our app! #WaterPurifier #CleanWater #Califnco #HealthLiving"

print(f"Selected Product: {selected_product['name']}")
print(f"Generated AI Caption:\n{caption}")
print("Status: Ready for n8n workflow integration (Instagram Graph API & WAHA WhatsApp Status).")
