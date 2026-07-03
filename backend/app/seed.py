"""Run with: python -m app.seed"""
from .database import SessionLocal, engine, Base
from .models import AdminUser, Solution, Project
from .auth import hash_password

SOLUTIONS = [
    {
        "icon": "🧠",
        "title": "AI Consulting",
        "description": "Strategic guidance on integrating AI into your business operations for maximum impact.",
        "details": "Our AI consulting service helps you identify high-value opportunities for AI adoption. We conduct thorough assessments of your current workflows, data infrastructure, and business goals to create a tailored AI roadmap. Services include feasibility studies, technology stack recommendations, ROI analysis, and change management planning. Whether you're just starting your AI journey or looking to scale existing initiatives, our consultants bring deep industry expertise to every engagement.",
    },
    {
        "icon": "💻",
        "title": "Custom Software Development",
        "description": "Bespoke software solutions designed and built to address your unique business challenges.",
        "details": "We build end-to-end custom software tailored to your specific needs. Our development process covers everything from requirement analysis and UX design to development, testing, and deployment. We specialize in web applications, mobile apps, API development, and enterprise systems. Our tech stack includes Python, JavaScript/TypeScript, React, Next.js, FastAPI, and cloud platforms like AWS and Azure. Every solution is built with scalability, security, and maintainability in mind.",
    },
    {
        "icon": "📊",
        "title": "Data Analytics & Visualization",
        "description": "Transform raw data into actionable insights with advanced analytics and interactive dashboards.",
        "details": "Our data analytics service turns your raw business data into clear, actionable insights. We design and build interactive dashboards, automated reports, and data pipelines that give you real-time visibility into your operations. Services include data warehouse design, ETL pipeline development, KPI tracking, predictive analytics, and custom visualization dashboards. We work with tools like Python, SQL, Power BI, Tableau, and custom-built solutions to deliver exactly what your team needs.",
    },
    {
        "icon": "🤖",
        "title": "Machine Learning Solutions",
        "description": "Build and deploy ML models that learn from your data to predict outcomes and automate decisions.",
        "details": "We develop production-ready machine learning models customized for your business problems. Our ML services cover the full lifecycle: data collection and preparation, feature engineering, model training and evaluation, deployment, and ongoing monitoring. Use cases include demand forecasting, customer churn prediction, fraud detection, recommendation engines, natural language processing, and computer vision. We ensure every model is explainable, reliable, and delivers measurable business value.",
    },
    {
        "icon": "⚙️",
        "title": "Process Automation",
        "description": "Streamline repetitive tasks with intelligent automation, reducing costs and improving efficiency.",
        "details": "Our process automation solutions eliminate manual, repetitive work so your team can focus on high-value activities. We combine RPA (Robotic Process Automation) with AI to automate complex business processes including document processing, data entry, email handling, invoice management, and workflow orchestration. We assess your current processes, identify automation opportunities, build and deploy bots, and provide ongoing support. Typical clients see 40-70% reduction in processing time and significant error reduction.",
    },
    {
        "icon": "☁️",
        "title": "Cloud Solutions & Migration",
        "description": "Scalable cloud infrastructure and migration services to modernize your technology stack.",
        "details": "We help businesses move to the cloud and optimize their infrastructure for performance, cost, and reliability. Our services include cloud architecture design, migration planning and execution, containerization with Docker and Kubernetes, CI/CD pipeline setup, infrastructure as code, and ongoing cloud cost optimization. We work with AWS, Google Cloud, and Azure to find the best fit for your needs. Whether you're migrating a legacy monolith or building cloud-native from scratch, we've got you covered.",
    },
]

# Projects keyed by solution title
PROJECTS = {
    "AI Consulting": [
        {"title": "RetailMart AI Strategy", "description": "Developed a comprehensive AI adoption roadmap for a mid-size retail chain, identifying 5 high-impact use cases including demand forecasting and personalized marketing. Resulted in a phased 18-month implementation plan.", "client_name": "RetailMart Inc.", "status": "completed"},
        {"title": "HealthFirst Clinical AI Assessment", "description": "Conducted feasibility study for AI-assisted diagnostics in a hospital network. Evaluated data readiness, regulatory requirements, and vendor options. Delivered a go/no-go recommendation with detailed cost-benefit analysis.", "client_name": "HealthFirst Hospital", "status": "completed"},
    ],
    "Custom Software Development": [
        {"title": "EduTrack Learning Management System", "description": "Built a full-featured LMS with course management, student enrollment, progress tracking, video streaming, and automated grading. Supports 5,000+ concurrent users with a React frontend and FastAPI backend.", "client_name": "EduTrack Academy", "status": "completed"},
        {"title": "LogiFlow Inventory Manager", "description": "Developed a real-time inventory management system with barcode scanning, automated reorder alerts, multi-warehouse support, and supplier integration. Reduced stockout incidents by 60%.", "client_name": "LogiFlow Logistics", "status": "completed"},
        {"title": "QuickBite Food Ordering App", "description": "Created a mobile-responsive food ordering platform with restaurant management dashboard, real-time order tracking, payment integration, and delivery driver app.", "client_name": "QuickBite Foods", "status": "in-progress"},
    ],
    "Data Analytics & Visualization": [
        {"title": "SalesVision Dashboard", "description": "Designed and deployed an interactive sales analytics dashboard tracking revenue, conversion rates, customer segments, and regional performance. Connected to live CRM data with hourly refresh.", "client_name": "TechVentures Corp.", "status": "completed"},
        {"title": "UrbanFlow Traffic Analysis", "description": "Built a data pipeline processing 2M+ daily traffic sensor readings. Created visualization dashboards showing congestion patterns, peak hours, and route optimization suggestions for city planners.", "client_name": "Kathmandu Metro", "status": "completed"},
    ],
    "Machine Learning Solutions": [
        {"title": "FraudShield Transaction Monitor", "description": "Developed a real-time fraud detection model processing 10,000+ transactions per minute. Uses ensemble methods (Random Forest + Neural Network) achieving 98.5% accuracy with less than 0.1% false positive rate.", "client_name": "PaySecure Finance", "status": "completed"},
        {"title": "SmartHire Resume Screener", "description": "Built an NLP-based resume screening system that automatically ranks candidates based on job requirements. Reduced HR screening time by 75% while improving candidate-job match quality.", "client_name": "TalentBridge HR", "status": "completed"},
        {"title": "CropSense Yield Predictor", "description": "Created a crop yield prediction model using satellite imagery, weather data, and soil sensors. Helps farmers optimize planting decisions and resource allocation across 500+ hectares.", "client_name": "AgriTech Nepal", "status": "in-progress"},
    ],
    "Process Automation": [
        {"title": "InvoiceBot Automated Processing", "description": "Deployed an intelligent invoice processing system that extracts data from PDF/scanned invoices using OCR + ML, validates against purchase orders, and auto-enters into the accounting system. Processes 500+ invoices daily.", "client_name": "GlobalTrade Ltd.", "status": "completed"},
        {"title": "HR Onboarding Automation", "description": "Automated the employee onboarding workflow including document collection, account provisioning, equipment requests, and training schedule generation. Reduced onboarding time from 5 days to 4 hours.", "client_name": "NexGen Solutions", "status": "completed"},
    ],
    "Cloud Solutions & Migration": [
        {"title": "LegacyLift ERP Migration", "description": "Migrated a 15-year-old on-premise ERP system to AWS with zero downtime. Containerized 12 microservices with Docker/Kubernetes, set up CI/CD pipelines, and implemented auto-scaling. Reduced infrastructure costs by 45%.", "client_name": "Everest Manufacturing", "status": "completed"},
        {"title": "MediaStream CDN Setup", "description": "Architected a cloud-native video streaming platform on Google Cloud with global CDN, adaptive bitrate encoding, and auto-scaling compute. Supports 50,000+ concurrent viewers with 99.9% uptime.", "client_name": "MediaStream Nepal", "status": "completed"},
    ],
}


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # Seed admin user
        existing_admin = db.query(AdminUser).filter(AdminUser.username == "admin").first()
        if existing_admin:
            print("Admin user already exists.")
        else:
            admin = AdminUser(
                username="admin",
                password_hash=hash_password("prasouls2026"),
            )
            db.add(admin)
            db.commit()
            print("Admin user created successfully!")
            print("  Username: admin")
            print("  Password: prasouls2026")

        # Seed solutions
        existing_solutions = db.query(Solution).count()
        if existing_solutions > 0:
            print(f"Solutions already seeded ({existing_solutions} found).")
        else:
            for s in SOLUTIONS:
                db.add(Solution(**s))
            db.commit()
            print(f"Seeded {len(SOLUTIONS)} solutions successfully!")

        # Seed projects
        existing_projects = db.query(Project).count()
        if existing_projects > 0:
            print(f"Projects already seeded ({existing_projects} found).")
        else:
            solutions = db.query(Solution).all()
            solution_map = {s.title: s.id for s in solutions}
            count = 0
            for solution_title, projects in PROJECTS.items():
                sid = solution_map.get(solution_title)
                if not sid:
                    print(f"  Warning: Solution '{solution_title}' not found, skipping projects.")
                    continue
                for p in projects:
                    db.add(Project(solution_id=sid, **p))
                    count += 1
            db.commit()
            print(f"Seeded {count} projects successfully!")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
