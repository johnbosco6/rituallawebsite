import json
import os

# Base directory
base_dir = r"c:\Users\wikto\OneDrive\Pulpit\Ritualla website\ritualla-app\messages"

# Read existing en.json
with open(os.path.join(base_dir, "en.json"), 'r', encoding='utf-8') as f:
    en_data = json.load(f)

# Add comprehensive Categories translation
en_data["Categories"] = {
    "title": "Find Your Perfect Service",
    "subtitle": "Browse 100+ services across 12 categories",
    "viewAll": "View All",
    "services": "Services",
    "servicesCount": "services",
    "quickStats": {
        "services": "Services",
        "professionals": "Professionals",
        "cities": "Cities"
    },
    "categoryNames": {
        "hair": "Hair",
        "nails": "Nails",
        "massage": "Massage",
        "facial": "Facial",
        "spa": "Spa",
        "makeup": "Makeup",
        "browsLashes": "Brows & Lashes",
        "waxing": "Waxing",
        "fitness": "Fitness",
        "barber": "Barber",
        "skinCare": "Skin Care",
        "wellness": "Wellness"
    },
    "servicesList": {
        "hair": {
            "haircut": "Haircut",
            "hairColoring": "Hair Coloring",
            "balayage": "Balayage",
            "highlights": "Highlights",
            "hairStyling": "Hair Styling",
            "blowdry": "Blowdry",
            "hairTreatment": "Hair Treatment",
            "keratinTreatment": "Keratin Treatment",
            "perm": "Perm",
            "hairExtensions": "Hair Extensions"
        },
        "nails": {
            "manicure": "Manicure",
            "pedicure": "Pedicure",
            "gelNails": "Gel Nails",
            "acrylicNails": "Acrylic Nails",
            "nailArt": "Nail Art",
            "frenchManicure": "French Manicure",
            "nailExtensions": "Nail Extensions",
            "nailRepair": "Nail Repair",
            "paraffinTreatment": "Paraffin Treatment"
        },
        "massage": {
            "swedishMassage": "Swedish Massage",
            "deepTissueMassage": "Deep Tissue Massage",
            "hotStoneMassage": "Hot Stone Massage",
            "thaiMassage": "Thai Massage",
            "sportsMassage": "Sports Massage",
            "prenatalMassage": "Prenatal Massage",
            "aromatherapyMassage": "Aromatherapy Massage",
            "reflexology": "Reflexology"
        },
        "facial": {
            "classicFacial": "Classic Facial",
            "antiAgingFacial": "Anti-Aging Facial",
            "acneTreatment": "Acne Treatment",
            "hydratingFacial": "Hydrating Facial",
            "chemicalPeel": "Chemical Peel",
            "microdermabrasion": "Microdermabrasion",
            "ledLightTherapy": "LED Light Therapy",
            "oxygenFacial": "Oxygen Facial"
        },
        "spa": {
            "bodyScrub": "Body Scrub",
            "bodyWrap": "Body Wrap",
            "sauna": "Sauna",
            "steamRoom": "Steam Room",
            "hydrotherapy": "Hydrotherapy",
            "saltRoom": "Salt Room",
            "mudBath": "Mud Bath",
            "detoxTreatment": "Detox Treatment",
            "couplesSpaPackage": "Couples Spa Package"
        },
        "makeup": {
            "bridalMakeup": "Bridal Makeup",
            "eventMakeup": "Event Makeup",
            "everydayMakeup": "Everyday Makeup",
            "makeupLessons": "Makeup Lessons",
            "airbrushMakeup": "Airbrush Makeup",
            "specialEffectsMakeup": "Special Effects Makeup",
            "makeupTrial": "Makeup Trial"
        },
        "browsLashes": {
            "eyebrowThreading": "Eyebrow Threading",
            "eyebrowTinting": "Eyebrow Tinting",
            "eyebrowWaxing": "Eyebrow Waxing",
            "microblading": "Microblading",
            "lashExtensions": "Lash Extensions",
            "lashLift": "Lash Lift",
            "lashTinting": "Lash Tinting",
            "browLamination": "Brow Lamination"
        },
        "waxing": {
            "brazilianWax": "Brazilian Wax",
            "bikiniWax": "Bikini Wax",
            "legWax": "Leg Wax",
            "armWax": "Arm Wax",
            "facialWax": "Facial Wax",
            "fullBodyWax": "Full Body Wax",
            "laserHairRemoval": "Laser Hair Removal",
            "sugaring": "Sugaring"
        },
        "fitness": {
            "personalTraining": "Personal Training",
            "groupFitness": "Group Fitness",
            "yogaClasses": "Yoga Classes",
            "pilates": "Pilates",
            "hiitTraining": "HIIT Training",
            "strengthTraining": "Strength Training",
            "cardioTraining": "Cardio Training",
            "stretchingSessions": "Stretching Sessions"
        },
        "barber": {
            "mensHaircut": "Men's Haircut",
            "beardTrim": "Beard Trim",
            "hotTowelShave": "Hot Towel Shave",
            "beardStyling": "Beard Styling",
            "hairBeardCombo": "Hair & Beard Combo",
            "kidsHaircut": "Kids Haircut",
            "scalpTreatment": "Scalp Treatment"
        },
        "skinCare": {
            "microneedling": "Microneedling",
            "dermaplaning": "Dermaplaning",
            "iplTreatment": "IPL Treatment",
            "laserSkinResurfacing": "Laser Skin Resurfacing",
            "scarTreatment": "Scar Treatment",
            "pigmentationTreatment": "Pigmentation Treatment",
            "skinTightening": "Skin Tightening"
        },
        "wellness": {
            "reiki": "Reiki",
            "acupuncture": "Acupuncture",
            "cuppingTherapy": "Cupping Therapy",
            "soundHealing": "Sound Healing",
            "crystalHealing": "Crystal Healing",
            "meditationSessions": "Meditation Sessions",
            "nutritionCounseling": "Nutrition Counseling"
        }
    }
}

# Write back to en.json
with open(os.path.join(base_dir, "en.json"), 'w', encoding='utf-8') as f:
    json.dump(en_data, f, ensure_ascii=False, indent=4)

print("✅ Categories translations added to en.json")
