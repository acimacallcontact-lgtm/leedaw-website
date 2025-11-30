import { Sun, Thermometer, Wind, Banknote } from 'lucide-react';
import { ServiceItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 1,
    slug: 'solaire',
    title: "Panneaux Solaires",
    shortDescription: "Produisez votre propre électricité verte et revendez le surplus. Une autonomie énergétique durable.",
    icon: Sun,
    heroImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    contentImage: "https://images.unsplash.com/photo-1615818499660-323c22e4343d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    fullDescription: "L'installation de panneaux photovoltaïques est aujourd'hui la solution la plus rentable pour réduire votre dépendance au réseau électrique. En transformant le rayonnement solaire en électricité, vous alimentez directement vos appareils ménagers, votre chauffage et votre ballon d'eau chaude. Le surplus est revendu à EDF Obligation d'Achat, générant un revenu passif garanti pendant 20 ans.",
    detailsTitle: "Pourquoi passer au solaire maintenant ?",
    detailsText: "Avec la hausse constante des prix de l'électricité (+15% à +25% par an), bloquer le prix de votre énergie n'a jamais été aussi crucial. Nos installations sont garanties 25 ans en production, assurant une sérénité totale sur le long terme.",
    benefits: [
      "Réduisez vos factures d'électricité jusqu'à 70%",
      "Générez un revenu grâce à la revente du surplus",
      "Valorisez votre patrimoine immobilier (DPE)",
      "Bénéficiez de la prime à l'autoconsommation de l'État"
    ]
  },
  {
    id: 2,
    slug: 'pac',
    title: "Pompe à Chaleur",
    shortDescription: "Remplacez votre chaudière fioul ou gaz. Chauffez votre maison à moindre coût grâce à l'aérothermie.",
    icon: Thermometer,
    heroImage: "https://images.unsplash.com/photo-1581094794329-cd282adaf088?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    contentImage: "https://images.unsplash.com/photo-1635338600171-d8a57e62704b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    fullDescription: "La Pompe à Chaleur (PAC) Air/Eau est le système de chauffage le plus plébiscité en rénovation. Elle capte les calories gratuites présentes dans l'air extérieur pour chauffer l'eau de votre circuit de chauffage central et votre eau sanitaire. Pour 1kWh d'électricité consommé, la PAC restitue jusqu'à 4kWh de chaleur : c'est ce qu'on appelle un COP (Coefficient de Performance) de 4.",
    detailsTitle: "Un confort thermique en toute saison",
    detailsText: "Fini la corvée de bois ou de fioul. La PAC fonctionne de manière autonome et peut être pilotée à distance. Certains modèles réversibles permettent même de rafraîchir votre logement en été, vous offrant un confort optimal toute l'année.",
    benefits: [
      "Divisez votre facture de chauffage par 3",
      "Supprimez votre chaudière fioul ou gaz polluante",
      "Éligible aux aides MaPrimeRénov' les plus élevées",
      "Système 2-en-1 : Chauffage et Eau Chaude Sanitaire"
    ]
  },
  {
    id: 3,
    slug: 'isolation',
    title: "Isolation Thermique",
    shortDescription: "Combles, murs, sols. Une maison bien isolée est la première étape indispensable pour réduire vos factures.",
    icon: Wind,
    heroImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    contentImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    fullDescription: "Saviez-vous que 30% de la chaleur s'échappe par le toit et 25% par les murs ? Isoler votre maison est l'investissement le plus rentable à court terme. Avant même de changer de chauffage, il faut s'assurer de garder la chaleur à l'intérieur. Nous utilisons des matériaux haute performance (laine de roche, laine de verre, ouate de cellulose) pour créer une enveloppe thermique efficace.",
    detailsTitle: "L'Isolation Thermique par l'Extérieur (ITE)",
    detailsText: "Notre spécialité est l'ITE : nous enveloppons votre maison d'un manteau isolant sans toucher à votre décoration intérieure. En plus des économies, vous offrez un ravalement de façade neuf à votre maison, augmentant immédiatement sa valeur.",
    benefits: [
      "Gain immédiat de 3°C à 4°C en hiver",
      "Maison fraîche en été (confort d'été)",
      "Suppression des ponts thermiques et de l'humidité",
      "Travaux subventionnés jusqu'à 90% selon revenus"
    ]
  },
  {
    id: 4,
    slug: 'cee',
    title: "Primes & CEE",
    shortDescription: "Nous déduisons directement les primes de l'état (MaPrimeRénov', CEE) de votre devis. Zéro avance de frais.",
    icon: Banknote,
    heroImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
    contentImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    fullDescription: "Le dispositif des Certificats d'Économies d'Énergie (CEE) et MaPrimeRénov' permet de financer massivement vos travaux. Cependant, les démarches peuvent être complexes. Chez Leedaw, nous sommes mandataires administratifs et financiers : nous montons les dossiers pour vous et déduisons les aides directement de votre facture.",
    detailsTitle: "Le Reste à Charge Zéro, c'est possible ?",
    detailsText: "Pour les ménages aux revenus modestes, le cumul des aides peut couvrir jusqu'à 90% du montant des travaux. Pour les autres, les aides restent substantielles. Nous vous proposons également des solutions de financement (Eco-PTZ) pour lisser le reste à charge sur les économies réalisées.",
    benefits: [
      "Prise en charge administrative à 100%",
      "Déduction immédiate des primes sur le devis",
      "Cumul CEE + MaPrimeRénov' optimisé",
      "Partenariat direct avec les obligés (Pollueurs-Payeurs)"
    ]
  },
];