// Configuration des tarifs
const TARIF_EAU = 400; // FCFA par m³
const TARIF_ELECTRICITE = 150; // FCFA par kWh

// Variables globales
let factures = JSON.parse(localStorage.getItem('factures')) || [];
let currentFacture = null;

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('dateFacture').value = new Date().toISOString().split('T')[0];
    afficherFactures();
    
    document.getElementById('factureForm').addEventListener('submit', calculerFacture);
    document.getElementById('saveFacture').addEventListener('click', enregistrerFacture);
    document.getElementById('generatePDF').addEventListener('click', genererPDF);
    document.getElementById('exportAllPDF').addEventListener('click', exporterToutesFactures);
    document.getElementById('clearAll').addEventListener('click', effacerTout);
});

function calculerFacture(e) {
    e.preventDefault();
    
    const numeroChambre = document.getElementById('numeroChambre').value;
    const ancienReleveEau = parseFloat(document.getElementById('ancienReleveEau').value);
    const nouveauReleveEau = parseFloat(document.getElementById('nouveauReleveEau').value);
    const ancienReleveElec = parseFloat(document.getElementById('ancienReleveElec').value);
    const nouveauReleveElec = parseFloat(document.getElementById('nouveauReleveElec').value);
    const nomLocataire = document.getElementById('nomLocataire').value;
    const dateFacture = document.getElementById('dateFacture').value;
    
    if (nouveauReleveEau < ancienReleveEau) {
        alert('Le nouveau relevé d\'eau ne peut pas être inférieur à l\'ancien relevé');
        return;
    }
    
    if (nouveauReleveElec < ancienReleveElec) {
        alert('Le nouveau relevé d\'électricité ne peut pas être inférieur à l\'ancien relevé');
        return;
    }
    
    const diffEau = nouveauReleveEau - ancienReleveEau;
    const diffElec = nouveauReleveElec - ancienReleveElec;
    const montantEau = diffEau * TARIF_EAU;
    const montantElec = diffElec * TARIF_ELECTRICITE;
    const montantTotal = montantEau + montantElec;
    
    document.getElementById('diffEau').textContent = diffEau.toFixed(2);
    document.getElementById('montantEau').textContent = montantEau.toFixed(0);
    document.getElementById('diffElec').textContent = diffElec.toFixed(2);
    document.getElementById('montantElec').textContent = montantElec.toFixed(0);
    document.getElementById('montantTotal').textContent = montantTotal.toFixed(0);
    
    currentFacture = {
        id: Date.now(),
        numeroChambre,
        nomLocataire,
        dateFacture,
        ancienReleveEau,
        nouveauReleveEau,
        ancienReleveElec,
        nouveauReleveElec,
        diffEau,
        diffElec,
        montantEau,
        montantElec,
        montantTotal,
        dateCreation: new Date().toISOString()
    };
    
    document.getElementById('resultsSection').style.display = 'block';
}

function enregistrerFacture() {
    if (!currentFacture) {
        alert('Veuillez d\'abord calculer une facture');
        return;
    }
    
    const factureExistante = factures.find(f => f.numeroChambre === currentFacture.numeroChambre);
    if (factureExistante) {
        if (!confirm('Une facture existe déjà pour cette chambre. Voulez-vous la remplacer ?')) {
            return;
        }
        factures = factures.filter(f => f.numeroChambre !== currentFacture.numeroChambre);
    }
    
    factures.push(currentFacture);
    localStorage.setItem('factures', JSON.stringify(factures));
    afficherFactures();
    
    document.getElementById('factureForm').reset();
    document.getElementById('dateFacture').value = new Date().toISOString().split('T')[0];
    document.getElementById('resultsSection').style.display = 'none';
    currentFacture = null;
    
    alert('Facture enregistrée avec succès !');
}

function afficherFactures() {
    const facturesList = document.getElementById('facturesList');
    
    if (factures.length === 0) {
        facturesList.innerHTML = '<p style="text-align: center; color: #6c757d; font-style: italic;">Aucune facture enregistrée</p>';
        return;
    }
    
    facturesList.innerHTML = factures.map(facture => `
        <div class="facture-item">
            <div class="facture-header">
                <div class="facture-title">Chambre ${facture.numeroChambre} - ${facture.nomLocataire}</div>
                <div class="facture-date">${new Date(facture.dateFacture).toLocaleDateString('fr-FR')}</div>
            </div>
            <div class="facture-details">
                <div class="facture-detail">
                    <h4>Consommation Eau</h4>
                    <p>${facture.diffEau.toFixed(2)} m³ - ${facture.montantEau.toFixed(0)} FCFA</p>
                </div>
                <div class="facture-detail">
                    <h4>Consommation Électricité</h4>
                    <p>${facture.diffElec.toFixed(2)} kWh - ${facture.montantElec.toFixed(0)} FCFA</p>
                </div>
            </div>
            <div class="facture-total">
                Total: ${facture.montantTotal.toFixed(0)} FCFA
            </div>
            <div class="facture-actions">
                <button class="btn btn-info" onclick="genererPDFFacture(${facture.id})">
                    <i class="fas fa-file-pdf"></i> PDF
                </button>
                <button class="btn btn-danger" onclick="supprimerFacture(${facture.id})">
                    <i class="fas fa-trash"></i> Supprimer
                </button>
            </div>
        </div>
    `).join('');
}

function supprimerFacture(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette facture ?')) {
        factures = factures.filter(f => f.id !== id);
        localStorage.setItem('factures', JSON.stringify(factures));
        afficherFactures();
    }
}

function effacerTout() {
    if (confirm('Êtes-vous sûr de vouloir supprimer toutes les factures ?')) {
        factures = [];
        localStorage.removeItem('factures');
        afficherFactures();
    }
}

function genererPDFFacture(id) {
    const facture = factures.find(f => f.id === id);
    if (!facture) return;
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('FACTURE EAU & ÉLECTRICITÉ', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Chambre: ${facture.numeroChambre}`, 20, 40);
    doc.text(`Locataire: ${facture.nomLocataire}`, 20, 50);
    doc.text(`Date: ${new Date(facture.dateFacture).toLocaleDateString('fr-FR')}`, 20, 60);
    
    doc.setFontSize(14);
    doc.text('Détails des Relevés:', 20, 80);
    
    doc.setFontSize(10);
    doc.text('Eau:', 20, 95);
    doc.text(`Ancien: ${facture.ancienReleveEau} m³`, 40, 95);
    doc.text(`Nouveau: ${facture.nouveauReleveEau} m³`, 40, 105);
    doc.text(`Différence: ${facture.diffEau.toFixed(2)} m³`, 40, 115);
    doc.text(`Montant: ${facture.montantEau.toFixed(0)} FCFA`, 40, 125);
    
    doc.text('Électricité:', 20, 145);
    doc.text(`Ancien: ${facture.ancienReleveElec} kWh`, 40, 145);
    doc.text(`Nouveau: ${facture.nouveauReleveElec} kWh`, 40, 155);
    doc.text(`Différence: ${facture.diffElec.toFixed(2)} kWh`, 40, 165);
    doc.text(`Montant: ${facture.montantElec.toFixed(0)} FCFA`, 40, 175);
    
    doc.setFontSize(16);
    doc.text(`TOTAL: ${facture.montantTotal.toFixed(0)} FCFA`, 20, 200);
    
    doc.setFontSize(8);
    doc.text(`Tarif Eau: ${TARIF_EAU} FCFA/m³`, 20, 220);
    doc.text(`Tarif Électricité: ${TARIF_ELECTRICITE} FCFA/kWh`, 20, 225);
    
    doc.save(`facture_chambre_${facture.numeroChambre}_${facture.dateFacture}.pdf`);
}

function genererPDF() {
    if (!currentFacture) {
        alert('Veuillez d\'abord calculer une facture');
        return;
    }
    genererPDFFacture(currentFacture.id);
}

function exporterToutesFactures() {
    if (factures.length === 0) {
        alert('Aucune facture à exporter');
        return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('RÉCAPITULATIF DES FACTURES', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Date d'export: ${new Date().toLocaleDateString('fr-FR')}`, 20, 35);
    
    const tableData = factures.map(f => [
        f.numeroChambre,
        f.nomLocataire,
        f.diffEau.toFixed(2),
        f.montantEau.toFixed(0),
        f.diffElec.toFixed(2),
        f.montantElec.toFixed(0),
        f.montantTotal.toFixed(0)
    ]);
    
    doc.autoTable({
        startY: 45,
        head: [['Chambre', 'Locataire', 'Eau (m³)', 'Montant Eau', 'Élec (kWh)', 'Montant Élec', 'Total']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [52, 152, 219] },
        styles: { fontSize: 8 }
    });
    
    const totalGeneral = factures.reduce((sum, f) => sum + f.montantTotal, 0);
    const yPos = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(14);
    doc.text(`TOTAL GÉNÉRAL: ${totalGeneral.toFixed(0)} FCFA`, 20, yPos);
    
    doc.save(`recapitulatif_factures_${new Date().toISOString().split('T')[0]}.pdf`);
} 