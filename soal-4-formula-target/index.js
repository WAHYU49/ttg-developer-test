function cariRumus(nums, target) {

    function helper(arr, exp) {

        if (arr.length === 1) {
            if (arr[0] === target) {
                return exp[0];
            }
            return null;
        }

        for (let i = 0; i < arr.length; i++) {
            for (let j = 0; j < arr.length; j++) {

                if (i !== j) {

                    let sisaAngka = [];
                    let sisaExp = [];

                    for (let k = 0; k < arr.length; k++) {
                        if (k !== i && k !== j) {
                            sisaAngka.push(arr[k]);
                            sisaExp.push(exp[k]);
                        }
                    }

                    let a = arr[i];
                    let b = arr[j];

                    let ea = exp[i];
                    let eb = exp[j];

                    let operasi = [
                        [a + b, `(${ea}+${eb})`],
                        [a - b, `(${ea}-${eb})`],
                        [a * b, `(${ea}*${eb})`]
                    ];

                    for (let [hasil, rumus] of operasi) {

                        let jawab = helper(
                            [...sisaAngka, hasil],
                            [...sisaExp, rumus]
                        );

                        if (jawab) return jawab;
                    }
                }
            }
        }

        return null;
    }

    return helper(nums, nums.map(String));
}

// TEST
console.log(cariRumus([1,4,5,6],16));
console.log(cariRumus([1,4,5,6],18));
console.log(cariRumus([1,4,5,6],50));