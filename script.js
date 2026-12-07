let ticket = ()=>{
    const name_input = document.getElementById("name");
    const age_input = document.getElementById("age");
    const class_input = document.getElementById("class");
    const gender_input = document.getElementById("gender");
    const otherchoice_input = document.querySelectorAll('input[name="otherchoice"]:checked');
    const result = document.getElementById("result");
    if(!validation()){
        result.innerText= "";
        return;
    }

    const otherchoicelist = Array.from(otherchoice_input).map(checkbox => checkbox.value);

    const class_price={
        economy:3000,
        premium_economy:4000,
        business:5000,
        first:6000
    };

    const extra_price={
        seat:500,
        food:200,
        insurance:118
    };

    const cabin_names = {
        economy: "Economy",
        premium_economy: "Premium Economy",
        business: "Business",
        first: "First"
    };

    const extra_names = {
        seat: "Window Seat",
        food: "Food",
        insurance: "Insurance"
    };

    const total = class_price[class_input.value] + otherchoicelist.reduce((sum, choice) => sum + extra_price[choice], 0);

    //result.innerText = `Total: ₹${final_amount.toFixed(2)}`;

    const final_amount = age_input.value >= 60 ? total * 0.85 : total;
    
    const selected_extras = otherchoicelist.length
        ? otherchoicelist.map(choice => extra_names[choice]).join(", ")
        : "None";
    const discount = total - final_amount;

    window.alert([
        "Booking confirmed!",
        `Passenger: ${name_input.value}`,
        `Age: ${age_input.value}`,
        `Gender: ${gender_input.options[gender_input.selectedIndex].text}`,
        `Cabin class: ${cabin_names[class_input.value]}`,
        `Extras: ${selected_extras}`,
        `Fare: ₹${total.toFixed(2)}`,
        `Discount: ₹${discount.toFixed(2)}`,
        `Total: ₹${final_amount.toFixed(2)}`
    ].join("\n"));
}

let validation = function(){
    const inputs = [
        ["name","Name"],
        ["age","Age"]
    ];

    for(const[id,label] of inputs){
        const input = document.getElementById(id);
        if(input.value ===""){
            alert(`Please enter ${label}`);
            input.focus();
            return false;
        } 
    }
    return true;
}