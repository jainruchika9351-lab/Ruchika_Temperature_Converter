function convertTemp(){

    let temp = document.getElementById("temp").value;
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if(temp === ""){
        result.innerHTML = "Please enter temperature.";
        return;
    }

    temp = parseFloat(temp);

    let c, f, k;

    if(unit === "celsius"){

        f = (temp * 9/5) + 32;
        k = temp + 273.15;

        result.innerHTML = `
            <p>${temp} °C</p>
            <p>${f.toFixed(2)} °F</p>
            <p>${k.toFixed(2)} K</p>
        `;

    }

    else if(unit === "fahrenheit"){

        c = (temp - 32) * 5/9;
        k = c + 273.15;

        result.innerHTML = `
            <p>${temp} °F</p>
            <p>${c.toFixed(2)} °C</p>
            <p>${k.toFixed(2)} K</p>
        `;

    }

    else{

        c = temp - 273.15;
        f = (c * 9/5) + 32;

        result.innerHTML = `
            <p>${temp} K</p>
            <p>${c.toFixed(2)} °C</p>
            <p>${f.toFixed(2)} °F</p>
        `;

    }

}