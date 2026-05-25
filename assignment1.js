function parseProductResponse(jsonString) {
    try {
        const parseData = JSON.parse(jsonString);

        return {
            productName: parseData.name ?? null,
            productPrice: parseData.price ?? null
        };
    }


    catch (error) {
        return {
            productName: null,
            productPrice: null
        };
    }
}

console.log(
    parseProductResponse(
        ' {"product_id":"1234", "name":"Apple Pencil", "price":10000, "brand":"Apple"} '
    )
);

console.log(parseProductResponse('Not valid json'));
console.log(parseProductResponse('{"product_id":"5678"}'));
