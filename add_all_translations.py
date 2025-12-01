import json
import os

base_dir = r"c:\Users\wikto\OneDrive\Pulpit\Ritualla website\ritualla-app\messages"

# ============================================================================
# ENGLISH TRANSLATIONS
# ============================================================================

with open(os.path.join(base_dir, "en.json"), 'r', encoding='utf-8') as f:
    en_data = json.load(f)

# Add BookingShowcase calendar and modal translations
en_data["BookingShowcase"]["monthNames"] = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
]
en_data["BookingShowcase"]["dayNames"] = ["S", "M", "T", "W", "T", "F", "S"]
en_data["BookingShowcase"]["dayNamesFull"] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

# Add Footer translations
en_data["Footer"]["citiesTitle"] = "Available in 30+ Cities"
en_data["Footer"]["countries"] = {
    "poland": "Poland",
    "france": "France",
    "usa": "USA"
}
en_data["Footer"]["cities"] = {
    "poland": ["Warsaw", "Krakow", "Gdansk", "Wroclaw", "Poznan", "Lodz", "Katowice", "Szczecin", "Bydgoszcz", "Lublin"],
    "france": ["Paris", "Lyon", "Marseille", "Nice", "Toulouse", "Bordeaux", "Nantes", "Strasbourg", "Lille", "Rennes"],
    "usa": ["New York", "Los Angeles", "Chicago", "Miami", "Houston", "Phoenix", "San Francisco", "Boston", "Seattle", "Las Vegas"]
}
en_data["Footer"]["serviceLinks"] = [
    "Hair Styling", "Massage Therapy", "Personal Training", "Nail Care",
    "Spa & Wellness", "Makeup Artistry", "Facial Treatments", "Waxing"
]
en_data["Footer"]["professionalLinks"] = [
    "List Your Business", "Partner Dashboard", "Pricing Plans", "Success Stories",
    "Marketing Tools", "Training & Resources"
]
en_data["Footer"]["companyLinks"] = [
    "About Us", "Careers", "Press & Media", "Blog", "Partnerships", "Investor Relations"
]
en_data["Footer"]["supportLinks"] = [
    "Help Center", "Safety Guidelines", "Terms of Service", "Privacy Policy",
    "Cookie Policy", "Accessibility"
]
en_data["Footer"]["contactLabels"] = {
    "email": "Email",
    "phone": "Phone",
    "headquarters": "Headquarters",
    "location": "Warsaw, Poland"
}
en_data["Footer"]["bottomLinks"] = {
    "terms": "Terms",
    "privacy": "Privacy",
    "cookies": "Cookies",
    "sitemap": "Sitemap"
}
en_data["Footer"]["copyright"] = "© 2024 Ritualla. All rights reserved."
en_data["Footer"]["subscriptionLabel"] = "Subscription:"
en_data["Footer"]["subscriptionPrice"] = "$39.99 USD/month"

with open(os.path.join(base_dir, "en.json"), 'w', encoding='utf-8') as f:
    json.dump(en_data, f, ensure_ascii=False, indent=4)

print("✅ English translations updated")

# ============================================================================
# FRENCH TRANSLATIONS
# ============================================================================

with open(os.path.join(base_dir, "fr.json"), 'r', encoding='utf-8') as f:
    fr_data = json.load(f)

# Add Categories for French
fr_data["Categories"] = {
    "title": "Trouvez Votre Service Parfait",
    "subtitle": "Parcourez plus de 100 services dans 12 catégories",
    "viewAll": "Voir Tout",
    "services": "Services",
    "servicesCount": "services",
    "quickStats": {
        "services": "Services",
        "professionals": "Professionnels",
        "cities": "Villes"
    },
    "categoryNames": {
        "hair": "Cheveux",
        "nails": "Ongles",
        "massage": "Massage",
        "facial": "Soins du Visage",
        "spa": "Spa",
        "makeup": "Maquillage",
        "browsLashes": "Sourcils et Cils",
        "waxing": "Épilation",
        "fitness": "Fitness",
        "barber": "Barbier",
        "skinCare": "Soins de la Peau",
        "wellness": "Bien-être"
    },
    "servicesList": {
        "hair": {
            "haircut": "Coupe de Cheveux",
            "hairColoring": "Coloration",
            "balayage": "Balayage",
            "highlights": "Mèches",
            "hairStyling": "Coiffure",
            "blowdry": "Brushing",
            "hairTreatment": "Soin Capillaire",
            "keratinTreatment": "Traitement à la Kératine",
            "perm": "Permanente",
            "hairExtensions": "Extensions"
        },
        "nails": {
            "manicure": "Manucure",
            "pedicure": "Pédicure",
            "gelNails": "Ongles en Gel",
            "acrylicNails": "Ongles Acryliques",
            "nailArt": "Nail Art",
            "frenchManicure": "Manucure Française",
            "nailExtensions": "Extensions d'Ongles",
            "nailRepair": "Réparation d'Ongles",
            "paraffinTreatment": "Traitement à la Paraffine"
        },
        "massage": {
            "swedishMassage": "Massage Suédois",
            "deepTissueMassage": "Massage des Tissus Profonds",
            "hotStoneMassage": "Massage aux Pierres Chaudes",
            "thaiMassage": "Massage Thaïlandais",
            "sportsMassage": "Massage Sportif",
            "prenatalMassage": "Massage Prénatal",
            "aromatherapyMassage": "Massage Aromathérapie",
            "reflexology": "Réflexologie"
        },
        "facial": {
            "classicFacial": "Soin du Visage Classique",
            "antiAgingFacial": "Soin Anti-Âge",
            "acneTreatment": "Traitement de l'Acné",
            "hydratingFacial": "Soin Hydratant",
            "chemicalPeel": "Peeling Chimique",
            "microdermabrasion": "Microdermabrasion",
            "ledLightTherapy": "Thérapie par Lumière LED",
            "oxygenFacial": "Soin à l'Oxygène"
        },
        "spa": {
            "bodyScrub": "Gommage Corporel",
            "bodyWrap": "Enveloppement Corporel",
            "sauna": "Sauna",
            "steamRoom": "Hammam",
            "hydrotherapy": "Hydrothérapie",
            "saltRoom": "Chambre de Sel",
            "mudBath": "Bain de Boue",
            "detoxTreatment": "Traitement Détox",
            "couplesSpaPackage": "Forfait Spa pour Couples"
        },
        "makeup": {
            "bridalMakeup": "Maquillage de Mariée",
            "eventMakeup": "Maquillage d'Événement",
            "everydayMakeup": "Maquillage Quotidien",
            "makeupLessons": "Cours de Maquillage",
            "airbrushMakeup": "Maquillage Aérographe",
            "specialEffectsMakeup": "Maquillage d'Effets Spéciaux",
            "makeupTrial": "Essai de Maquillage"
        },
        "browsLashes": {
            "eyebrowThreading": "Épilation des Sourcils au Fil",
            "eyebrowTinting": "Teinture des Sourcils",
            "eyebrowWaxing": "Épilation des Sourcils à la Cire",
            "microblading": "Microblading",
            "lashExtensions": "Extensions de Cils",
            "lashLift": "Rehaussement de Cils",
            "lashTinting": "Teinture de Cils",
            "browLamination": "Lamination des Sourcils"
        },
        "waxing": {
            "brazilianWax": "Épilation Brésilienne",
            "bikiniWax": "Épilation Maillot",
            "legWax": "Épilation des Jambes",
            "armWax": "Épilation des Bras",
            "facialWax": "Épilation du Visage",
            "fullBodyWax": "Épilation Intégrale",
            "laserHairRemoval": "Épilation au Laser",
            "sugaring": "Épilation au Sucre"
        },
        "fitness": {
            "personalTraining": "Entraînement Personnel",
            "groupFitness": "Fitness en Groupe",
            "yogaClasses": "Cours de Yoga",
            "pilates": "Pilates",
            "hiitTraining": "Entraînement HIIT",
            "strengthTraining": "Musculation",
            "cardioTraining": "Cardio",
            "stretchingSessions": "Séances d'Étirement"
        },
        "barber": {
            "mensHaircut": "Coupe Homme",
            "beardTrim": "Taille de Barbe",
            "hotTowelShave": "Rasage à la Serviette Chaude",
            "beardStyling": "Stylisation de Barbe",
            "hairBeardCombo": "Combo Cheveux et Barbe",
            "kidsHaircut": "Coupe Enfant",
            "scalpTreatment": "Soin du Cuir Chevelu"
        },
        "skinCare": {
            "microneedling": "Microneedling",
            "dermaplaning": "Dermaplaning",
            "iplTreatment": "Traitement IPL",
            "laserSkinResurfacing": "Resurfaçage Laser",
            "scarTreatment": "Traitement des Cicatrices",
            "pigmentationTreatment": "Traitement de la Pigmentation",
            "skinTightening": "Raffermissement de la Peau"
        },
        "wellness": {
            "reiki": "Reiki",
            "acupuncture": "Acupuncture",
            "cuppingTherapy": "Thérapie par Ventouses",
            "soundHealing": "Guérison par le Son",
            "crystalHealing": "Lithothérapie",
            "meditationSessions": "Séances de Méditation",
            "nutritionCounseling": "Conseil Nutritionnel"
        }
    }
}

# Add BookingShowcase for French
fr_data["BookingShowcase"]["monthNames"] = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
]
fr_data["BookingShowcase"]["dayNames"] = ["D", "L", "M", "M", "J", "V", "S"]
fr_data["BookingShowcase"]["dayNamesFull"] = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"]

# Add Footer for French
fr_data["Footer"]["citiesTitle"] = "Disponible dans plus de 30 villes"
fr_data["Footer"]["countries"] = {
    "poland": "Pologne",
    "france": "France",
    "usa": "États-Unis"
}
fr_data["Footer"]["cities"] = {
    "poland": ["Varsovie", "Cracovie", "Gdansk", "Wroclaw", "Poznan", "Lodz", "Katowice", "Szczecin", "Bydgoszcz", "Lublin"],
    "france": ["Paris", "Lyon", "Marseille", "Nice", "Toulouse", "Bordeaux", "Nantes", "Strasbourg", "Lille", "Rennes"],
    "usa": ["New York", "Los Angeles", "Chicago", "Miami", "Houston", "Phoenix", "San Francisco", "Boston", "Seattle", "Las Vegas"]
}
fr_data["Footer"]["serviceLinks"] = [
    "Coiffure", "Massothérapie", "Entraînement Personnel", "Soins des Ongles",
    "Spa et Bien-être", "Maquillage Artistique", "Soins du Visage", "Épilation"
]
fr_data["Footer"]["professionalLinks"] = [
    "Ajouter Votre Entreprise", "Tableau de Bord Partenaire", "Plans Tarifaires", "Témoignages de Réussite",
    "Outils Marketing", "Formation et Ressources"
]
fr_data["Footer"]["companyLinks"] = [
    "À Propos", "Carrières", "Presse et Médias", "Blog", "Partenariats", "Relations Investisseurs"
]
fr_data["Footer"]["supportLinks"] = [
    "Centre d'Aide", "Consignes de Sécurité", "Conditions d'Utilisation", "Politique de Confidentialité",
    "Politique des Cookies", "Accessibilité"
]
fr_data["Footer"]["contactLabels"] = {
    "email": "Email",
    "phone": "Téléphone",
    "headquarters": "Siège Social",
    "location": "Varsovie, Pologne"
}
fr_data["Footer"]["bottomLinks"] = {
    "terms": "Conditions",
    "privacy": "Confidentialité",
    "cookies": "Cookies",
    "sitemap": "Plan du Site"
}
fr_data["Footer"]["copyright"] = "© 2024 Ritualla. Tous droits réservés."
fr_data["Footer"]["subscriptionLabel"] = "Abonnement :"
fr_data["Footer"]["subscriptionPrice"] = "39,99 € /mois"

with open(os.path.join(base_dir, "fr.json"), 'w', encoding='utf-8') as f:
    json.dump(fr_data, f, ensure_ascii=False, indent=4)

print("✅ French translations updated")

# ============================================================================
# POLISH TRANSLATIONS
# ============================================================================

with open(os.path.join(base_dir, "pl.json"), 'r', encoding='utf-8') as f:
    pl_data = json.load(f)

# Add Categories for Polish
pl_data["Categories"] = {
    "title": "Znajdź Idealną Usługę",
    "subtitle": "Przeglądaj ponad 100 usług w 12 kategoriach",
    "viewAll": "Zobacz Wszystkie",
    "services": "Usługi",
    "servicesCount": "usługi",
    "quickStats": {
        "services": "Usługi",
        "professionals": "Profesjonaliści",
        "cities": "Miasta"
    },
    "categoryNames": {
        "hair": "Włosy",
        "nails": "Paznokcie",
        "massage": "Masaż",
        "facial": "Zabiegi na Twarz",
        "spa": "Spa",
        "makeup": "Makijaż",
        "browsLashes": "Brwi i Rzęsy",
        "waxing": "Depilacja",
        "fitness": "Fitness",
        "barber": "Barber",
        "skinCare": "Pielęgnacja Skóry",
        "wellness": "Wellness"
    },
    "servicesList": {
        "hair": {
            "haircut": "Strzyżenie",
            "hairColoring": "Koloryzacja",
            "balayage": "Balayage",
            "highlights": "Pasemka",
            "hairStyling": "Stylizacja Włosów",
            "blowdry": "Modelowanie",
            "hairTreatment": "Zabieg na Włosy",
            "keratinTreatment": "Keratynowe Prostowanie",
            "perm": "Trwała Ondulacja",
            "hairExtensions": "Przedłużanie Włosów"
        },
        "nails": {
            "manicure": "Manicure",
            "pedicure": "Pedicure",
            "gelNails": "Paznokcie Żelowe",
            "acrylicNails": "Paznokcie Akrylowe",
            "nailArt": "Zdobienie Paznokci",
            "frenchManicure": "Manicure Francuski",
            "nailExtensions": "Przedłużanie Paznokci",
            "nailRepair": "Naprawa Paznokci",
            "paraffinTreatment": "Zabieg Parafinowy"
        },
        "massage": {
            "swedishMassage": "Masaż Szwedzki",
            "deepTissueMassage": "Masaż Tkanek Głębokich",
            "hotStoneMassage": "Masaż Gorącymi Kamieniami",
            "thaiMassage": "Masaż Tajski",
            "sportsMassage": "Masaż Sportowy",
            "prenatalMassage": "Masaż dla Kobiet w Ciąży",
            "aromatherapyMassage": "Masaż Aromaterapeutyczny",
            "reflexology": "Refleksologia"
        },
        "facial": {
            "classicFacial": "Klasyczny Zabieg na Twarz",
            "antiAgingFacial": "Zabieg Anti-Aging",
            "acneTreatment": "Leczenie Trądziku",
            "hydratingFacial": "Zabieg Nawilżający",
            "chemicalPeel": "Peeling Chemiczny",
            "microdermabrasion": "Mikrodermabrazja",
            "ledLightTherapy": "Terapia Światłem LED",
            "oxygenFacial": "Tlenoterapia"
        },
        "spa": {
            "bodyScrub": "Peeling Ciała",
            "bodyWrap": "Okład Ciała",
            "sauna": "Sauna",
            "steamRoom": "Łaźnia Parowa",
            "hydrotherapy": "Hydroterapia",
            "saltRoom": "Grota Solna",
            "mudBath": "Kąpiel Błotna",
            "detoxTreatment": "Zabieg Detoksykujący",
            "couplesSpaPackage": "Pakiet Spa dla Par"
        },
        "makeup": {
            "bridalMakeup": "Makijaż Ślubny",
            "eventMakeup": "Makijaż Okolicznościowy",
            "everydayMakeup": "Makijaż Dzienny",
            "makeupLessons": "Lekcje Makijażu",
            "airbrushMakeup": "Makijaż Airbrush",
            "specialEffectsMakeup": "Makijaż Efektów Specjalnych",
            "makeupTrial": "Próba Makijażu"
        },
        "browsLashes": {
            "eyebrowThreading": "Regulacja Brwi Nitką",
            "eyebrowTinting": "Henna Brwi",
            "eyebrowWaxing": "Depilacja Brwi Woskiem",
            "microblading": "Microblading",
            "lashExtensions": "Przedłużanie Rzęs",
            "lashLift": "Laminacja Rzęs",
            "lashTinting": "Henna Rzęs",
            "browLamination": "Laminacja Brwi"
        },
        "waxing": {
            "brazilianWax": "Depilacja Brazylijka",
            "bikiniWax": "Depilacja Bikini",
            "legWax": "Depilacja Nóg",
            "armWax": "Depilacja Rąk",
            "facialWax": "Depilacja Twarzy",
            "fullBodyWax": "Depilacja Całego Ciała",
            "laserHairRemoval": "Depilacja Laserowa",
            "sugaring": "Depilacja Pastą Cukrową"
        },
        "fitness": {
            "personalTraining": "Trening Personalny",
            "groupFitness": "Fitness Grupowy",
            "yogaClasses": "Zajęcia Jogi",
            "pilates": "Pilates",
            "hiitTraining": "Trening HIIT",
            "strengthTraining": "Trening Siłowy",
            "cardioTraining": "Trening Cardio",
            "stretchingSessions": "Sesje Rozciągające"
        },
        "barber": {
            "mensHaircut": "Strzyżenie Męskie",
            "beardTrim": "Przycinanie Brody",
            "hotTowelShave": "Golenie z Gorącym Ręcznikiem",
            "beardStyling": "Stylizacja Brody",
            "hairBeardCombo": "Strzyżenie + Broda",
            "kidsHaircut": "Strzyżenie Dziecięce",
            "scalpTreatment": "Zabieg na Skórę Głowy"
        },
        "skinCare": {
            "microneedling": "Mikronakłuwanie",
            "dermaplaning": "Dermaplaning",
            "iplTreatment": "Zabieg IPL",
            "laserSkinResurfacing": "Laserowe Odmładzanie Skóry",
            "scarTreatment": "Leczenie Blizn",
            "pigmentationTreatment": "Leczenie Przebarwień",
            "skinTightening": "Ujędrnianie Skóry"
        },
        "wellness": {
            "reiki": "Reiki",
            "acupuncture": "Akupunktura",
            "cuppingTherapy": "Bańki Chińskie",
            "soundHealing": "Terapia Dźwiękiem",
            "crystalHealing": "Litoterapia",
            "meditationSessions": "Sesje Medytacji",
            "nutritionCounseling": "Poradnictwo Żywieniowe"
        }
    }
}

# Add BookingShowcase for Polish
pl_data["BookingShowcase"]["monthNames"] = [
    "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
    "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"
]
pl_data["BookingShowcase"]["dayNames"] = ["N", "P", "W", "Ś", "C", "P", "S"]
pl_data["BookingShowcase"]["dayNamesFull"] = ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"]

# Add Footer for Polish
pl_data["Footer"]["citiesTitle"] = "Dostępne w ponad 30 miastach"
pl_data["Footer"]["countries"] = {
    "poland": "Polska",
    "france": "Francja",
    "usa": "USA"
}
pl_data["Footer"]["cities"] = {
    "poland": ["Warszawa", "Kraków", "Gdańsk", "Wrocław", "Poznań", "Łódź", "Katowice", "Szczecin", "Bydgoszcz", "Lublin"],
    "france": ["Paryż", "Lyon", "Marsylia", "Nicea", "Tuluza", "Bordeaux", "Nantes", "Strasburg", "Lille", "Rennes"],
    "usa": ["Nowy Jork", "Los Angeles", "Chicago", "Miami", "Houston", "Phoenix", "San Francisco", "Boston", "Seattle", "Las Vegas"]
}
pl_data["Footer"]["serviceLinks"] = [
    "Stylizacja Włosów", "Masaż Terapeutyczny", "Trening Personalny", "Pielęgnacja Paznokci",
    "Spa i Wellness", "Makijaż Artystyczny", "Zabiegi na Twarz", "Depilacja"
]
pl_data["Footer"]["professionalLinks"] = [
    "Dodaj Swój Biznes", "Panel Partnera", "Plany Cenowe", "Historie Sukcesu",
    "Narzędzia Marketingowe", "Szkolenia i Zasoby"
]
pl_data["Footer"]["companyLinks"] = [
    "O Nas", "Kariera", "Prasa i Media", "Blog", "Partnerstwa", "Relacje Inwestorskie"
]
pl_data["Footer"]["supportLinks"] = [
    "Centrum Pomocy", "Wytyczne Bezpieczeństwa", "Warunki Usługi", "Polityka Prywatności",
    "Polityka Cookies", "Dostępność"
]
pl_data["Footer"]["contactLabels"] = {
    "email": "Email",
    "phone": "Telefon",
    "headquarters": "Siedziba Główna",
    "location": "Warszawa, Polska"
}
pl_data["Footer"]["bottomLinks"] = {
    "terms": "Warunki",
    "privacy": "Prywatność",
    "cookies": "Cookies",
    "sitemap": "Mapa Strony"
}
pl_data["Footer"]["copyright"] = "© 2024 Ritualla. Wszelkie prawa zastrzeżone."
pl_data["Footer"]["subscriptionLabel"] = "Subskrypcja:"
pl_data["Footer"]["subscriptionPrice"] = "159 zł/miesiąc"

with open(os.path.join(base_dir, "pl.json"), 'w', encoding='utf-8') as f:
    json.dump(pl_data, f, ensure_ascii=False, indent=4)

print("✅ Polish translations updated")

print("\n🎉 ALL TRANSLATIONS COMPLETED SUCCESSFULLY!")
print("   - Categories: 12 categories + 100+ services")
print("   - BookingShowcase: Month names, day names")
print("   - Footer: All sections, cities, links")
