#!/usr/bin/env python3
"""
Script to initialize the database with seed data
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
from seed_data import seed_portfolio
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')


async def init_database():
    """Initialize database with seed data"""
    print("🔄 Connecting to MongoDB...")
    
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    print("✓ Connected to MongoDB")
    
    # Check if portfolio already exists
    existing = await db.portfolio.find_one()
    
    if existing:
        print("⚠️  Portfolio data already exists in database")
        response = input("Do you want to reset the database? (yes/no): ")
        if response.lower() != 'yes':
            print("❌ Database initialization cancelled")
            client.close()
            return
        
        # Delete existing data
        await db.portfolio.delete_many({})
        print("🗑️  Existing data deleted")
    
    # Add timestamps
    seed_portfolio['created_at'] = datetime.utcnow()
    seed_portfolio['updated_at'] = datetime.utcnow()
    
    # Insert seed data
    result = await db.portfolio.insert_one(seed_portfolio)
    
    if result.inserted_id:
        print("✅ Portfolio data successfully initialized!")
        print(f"📊 Inserted document ID: {result.inserted_id}")
        
        # Print summary
        print("\n📋 Data Summary:")
        print(f"   - Personal Info: {seed_portfolio['personalInfo']['name']}")
        print(f"   - Experience entries: {len(seed_portfolio['experience'])}")
        print(f"   - Skills categories: {len(seed_portfolio['skills'])}")
        print(f"   - Achievements: {len(seed_portfolio['achievements'])}")
        print(f"   - Case Studies: {len(seed_portfolio['caseStudies'])}")
        print(f"   - Testimonials: {len(seed_portfolio['testimonials'])}")
        print(f"   - Education: {len(seed_portfolio['education'])}")
        print(f"   - Certifications: {len(seed_portfolio['certifications'])}")
    else:
        print("❌ Failed to initialize database")
    
    client.close()


if __name__ == "__main__":
    print("🚀 Portfolio Database Initialization")
    print("=" * 50)
    asyncio.run(init_database())
    print("=" * 50)
