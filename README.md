# Gestionnaire de Factures - Eau & Électricité

Une application web moderne pour gérer les factures d'eau et d'électricité par chambre, développée en HTML, CSS et JavaScript.

## 🚀 Fonctionnalités

### ✨ Calcul automatique des factures
- Saisie des anciens et nouveaux relevés d'eau et d'électricité
- Calcul automatique des différences de consommation
- Application des tarifs configurés :
  - **Eau** : 400 FCFA par m³
  - **Électricité** : 150 FCFA par kWh
- Affichage en temps réel des montants

### 📊 Gestion des factures
- Enregistrement des factures par chambre
- Stockage local (localStorage) sans base de données
- Gestion des locataires par chambre
- Historique complet des factures

### 📄 Export PDF
- Génération de factures individuelles en PDF
- Export d'un récapitulatif complet de toutes les factures
- Format professionnel avec détails complets

### 🎨 Interface moderne
- Design responsive et moderne
- Interface intuitive et facile à utiliser
- Compatible mobile et desktop

## 📁 Structure du projet

```
factureFabio/
├── index.html          # Page principale de l'application
├── styles.css          # Styles CSS pour l'interface
├── script.js           # Logique JavaScript de l'application
└── README.md           # Documentation du projet
```

## 🛠️ Technologies utilisées

- **HTML5** : Structure de l'application
- **CSS3** : Styles et mise en page responsive
- **JavaScript (ES6+)** : Logique métier et interactions
- **jsPDF** : Génération de fichiers PDF
- **Font Awesome** : Icônes modernes
- **localStorage** : Stockage local des données

## 🚀 Installation et utilisation

### 1. Téléchargement
Clonez ou téléchargez le projet dans un dossier local.

### 2. Lancement
Ouvrez le fichier `index.html` dans votre navigateur web préféré.

### 3. Utilisation

#### Saisie d'une nouvelle facture :
1. Remplissez le formulaire avec :
   - Numéro de chambre
   - Ancien et nouveau relevé d'eau
   - Ancien et nouveau relevé d'électricité
   - Nom du locataire
   - Date de facturation

2. Cliquez sur "Calculer Facture" pour voir les résultats

3. Enregistrez la facture ou générez directement un PDF

#### Gestion des factures :
- Visualisez toutes les factures enregistrées
- Exportez des factures individuelles en PDF
- Exportez un récapitulatif complet
- Supprimez des factures si nécessaire

## 💡 Fonctionnalités détaillées

### Calcul des factures
- **Validation** : Vérification que les nouveaux relevés sont supérieurs aux anciens
- **Calculs automatiques** :
  - Différence de consommation = Nouveau relevé - Ancien relevé
  - Montant = Différence × Tarif unitaire
  - Total = Montant eau + Montant électricité

### Export PDF
- **Factures individuelles** : Détails complets par chambre
- **Récapitulatif global** : Tableau de toutes les factures avec total général
- **Format professionnel** : En-tête, détails, tarifs et totaux

### Stockage des données
- **localStorage** : Persistance des données entre les sessions
- **Structure JSON** : Données organisées et facilement accessibles
- **Sauvegarde automatique** : Pas de perte de données

## 🎯 Tarifs configurés

| Service | Tarif unitaire |
|---------|----------------|
| Eau | 400 FCFA/m³ |
| Électricité | 150 FCFA/kWh |

## 📱 Compatibilité

- ✅ Chrome (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile (responsive)

## 🔧 Personnalisation

### Modifier les tarifs
Dans le fichier `script.js`, modifiez les constantes :
```javascript
const TARIF_EAU = 400; // Nouveau tarif eau
const TARIF_ELECTRICITE = 150; // Nouveau tarif électricité
```

### Modifier l'apparence
Éditez le fichier `styles.css` pour personnaliser :
- Couleurs
- Polices
- Mise en page
- Animations

## 📞 Support

Pour toute question ou suggestion d'amélioration, n'hésitez pas à contacter l'équipe de développement.

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2024  
**Développé avec** ❤️ pour la gestion immobilière 