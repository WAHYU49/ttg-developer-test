function cariAngkaHilang(arr) {

    // urutkan angka kecil ke besar
    arr.sort((a, b) => a - b);

    for (let i = 0; i < arr.length - 1; i++) {

        // kalau angka berikutnya bukan +1
        if (arr[i + 1] !== arr[i] + 1) {
            return arr[i] + 1;
        }

    }
}

// Test
console.log(cariAngkaHilang([3,0,2,4]));
console.log(cariAngkaHilang([3106,3102,3104,3105,3107]));