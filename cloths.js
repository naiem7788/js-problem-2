function clothsQuantity(shirtQuantity, pantsQuantity, shoeQuantity) {
    const perShirtCost = 500;
    const perPantsCost = 350;
    const perShoeCost = 900;

    const shirtTotalCost = shirtQuantity * perShirtCost;
    const pantsTotalCost = pantsQuantity * perPantsCost;
    const shoeTotalCost = shoeQuantity * perShoeCost;

    const totalCost = shirtTotalCost + pantsTotalCost + shoeTotalCost;

    return totalCost;
}

const cost = clothsQuantity(2, 1, 1);
console.log('Total cost: ', cost);