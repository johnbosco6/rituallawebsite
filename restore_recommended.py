import json
import os

base_dir = r"c:\Users\wikto\OneDrive\Pulpit\Ritualla website\ritualla-app\messages"

# Recommended Content
recommended_en = {
    "title": "Recommended Near You",
    "titleLive": "LIVE",
    "discoverVenues": "Discover top-rated beauty venues near you",
    "showingVenues": "Showing venues in",
    "yourArea": "your area",
    "locating": "Locating...",
    "updateLocation": "Update Location",
    "viewAll": "View All",
    "topRated": "Top Rated",
    "beautySalon": "Beauty Salon",
    "freeTrialBadge": "1 Month Free",
    "startFreeTrial": "Start Free Trial",
    "unlimitedBookings": "Unlimited Bookings",
    "unlimitedBookingsDesc": "Accept unlimited appointments with no booking fees",
    "clientManagement": "Client Management",
    "clientManagementDesc": "Manage your clients and their preferences effortlessly",
    "marketingTools": "Marketing Tools",
    "marketingToolsDesc": "Promote your services with built-in marketing features",
    "analytics": "Analytics & Insights",
    "analyticsDesc": "Track your performance with detailed analytics",
    "onlinePayments": "Online Payments",
    "onlinePaymentsDesc": "Accept secure payments directly through the platform",
    "support": "Priority Support",
    "supportDesc": "Get dedicated support whenever you need it",
    "satisfaction": "Satisfaction"
}

recommended_fr = {
    "title": "Recommandés Près de Vous",
    "titleLive": "EN DIRECT",
    "discoverVenues": "Découvrez les meilleurs salons de beauté près de chez vous",
    "showingVenues": "Affichage des lieux à",
    "yourArea": "votre région",
    "locating": "Localisation...",
    "updateLocation": "Mettre à Jour la Position",
    "viewAll": "Voir Tout",
    "topRated": "Meilleur Classement",
    "beautySalon": "Salon de Beauté",
    "freeTrialBadge": "1 Mois Gratuit",
    "startFreeTrial": "Commencer l'Essai Gratuit",
    "unlimitedBookings": "Réservations Illimitées",
    "unlimitedBookingsDesc": "Acceptez des rendez-vous illimités sans frais de réservation",
    "clientManagement": "Gestion des Clients",
    "clientManagementDesc": "Gérez vos clients et leurs préférences sans effort",
    "marketingTools": "Outils Marketing",
    "marketingToolsDesc": "Promouvez vos services avec des fonctionnalités marketing intégrées",
    "analytics": "Analyses et Statistiques",
    "analyticsDesc": "Suivez vos performances avec des analyses détaillées",
    "onlinePayments": "Paiements en Ligne",
    "onlinePaymentsDesc": "Acceptez des paiements sécurisés directement via la plateforme",
    "support": "Support Prioritaire",
    "supportDesc": "Bénéficiez d'un support dédié quand vous en avez besoin",
    "satisfaction": "Satisfaction"
}

recommended_pl = {
    "title": "Polecane w Twojej Okolicy",
    "titleLive": "NA ŻYWO",
    "discoverVenues": "Odkryj najlepiej oceniane salony beauty w Twojej okolicy",
    "showingVenues": "Pokazywanie miejsc w",
    "yourArea": "Twojej okolicy",
    "locating": "Lokalizowanie...",
    "updateLocation": "Zaktualizuj Lokalizację",
    "viewAll": "Zobacz Wszystkie",
    "topRated": "Najwyżej Oceniane",
    "beautySalon": "Salon Piękności",
    "freeTrialBadge": "1 Miesiąc Gratis",
    "startFreeTrial": "Rozpocznij Darmowy Period",
    "unlimitedBookings": "Nielimitowane Rezerwacje",
    "unlimitedBookingsDesc": "Przyjmuj nielimitowane wizyty bez opłat za rezerwację",
    "clientManagement": "Zarządzanie Klientami",
    "clientManagementDesc": "Zarządzaj klientami i ich preferencjami bez wysiłku",
    "marketingTools": "Narzędzia Marketingowe",
    "marketingToolsDesc": "Promuj swoje usługi dzięki wbudowanym funkcjom marketingowym",
    "analytics": "Analityka i Statystyki",
    "analyticsDesc": "Śledź swoje wyniki dzięki szczegółowej analityce",
    "onlinePayments": "Płatności Online",
    "onlinePaymentsDesc": "Przyjmuj bezpieczne płatności bezpośrednio przez platformę",
    "support": "Priorytetowe Wsparcie",
    "supportDesc": "Otrzymaj dedykowane wsparcie kiedy tylko potrzebujesz",
    "satisfaction": "Zadowolenie"
}

def update_file(filename, content):
    filepath = os.path.join(base_dir, filename)
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        data["Recommended"] = content
        
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=4)
        print(f"✅ Updated {filename}")
    except Exception as e:
        print(f"❌ Error updating {filename}: {e}")

update_file("en.json", recommended_en)
update_file("fr.json", recommended_fr)
update_file("pl.json", recommended_pl)
