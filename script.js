document.addEventListener('DOMContentLoaded', () => {
    const packsInput = document.getElementById('packs');
    const rublesInput = document.getElementById('rubles');
    const PRICE_PER_PACK = 30; // 30 rubles per pack

    // Helper function to format numbers (remove trailing zeros if exact)
    const formatNumber = (num) => {
        if (!num || isNaN(num)) return '';
        // If it's a whole number, return as is. If not, maximum 2 decimal places.
        return Number.isInteger(num) ? num : parseFloat(num.toFixed(2));
    };

    packsInput.addEventListener('input', (e) => {
        const packs = parseFloat(e.target.value);
        if (!isNaN(packs) && packs >= 0) {
            const rubles = packs * PRICE_PER_PACK;
            rublesInput.value = formatNumber(rubles);
        } else {
            rublesInput.value = '';
        }
    });

    rublesInput.addEventListener('input', (e) => {
        const rubles = parseFloat(e.target.value);
        if (!isNaN(rubles) && rubles >= 0) {
            const packs = rubles / PRICE_PER_PACK;
            packsInput.value = formatNumber(packs);
        } else {
            packsInput.value = '';
        }
    });

    // --- Kvass Calculator Logic ---
    const kvassPacksInput = document.getElementById('kvass-packs');
    const kvassRublesInput = document.getElementById('kvass-rubles');
    const PRICE_PER_PACK_KVASS = 150;

    kvassPacksInput.addEventListener('input', (e) => {
        const packs = parseFloat(e.target.value);
        if (!isNaN(packs) && packs >= 0) {
            const rubles = packs * PRICE_PER_PACK_KVASS;
            kvassRublesInput.value = formatNumber(rubles);
        } else {
            kvassRublesInput.value = '';
        }
    });

    kvassRublesInput.addEventListener('input', (e) => {
        const rubles = parseFloat(e.target.value);
        if (!isNaN(rubles) && rubles >= 0) {
            const packs = rubles / PRICE_PER_PACK_KVASS;
            kvassPacksInput.value = formatNumber(packs);
        } else {
            kvassPacksInput.value = '';
        }
    });
});
