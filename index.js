const convert_button = document.getElementById("convert-button")
const lenght_display = document.getElementById("lenght-display")
const volume_display = document.getElementById("volume-display")
const mass_display = document.getElementById("mass-display")
const input_number = document.getElementById("input-number")


convert_button.addEventListener("click", function(){

    let check_value = input_number.value

    if (check_value !== "" && !isNaN(check_value)){

        let save_value = check_value

        lenght_display.querySelectorAll("p").forEach(p => p.remove())
        volume_display.querySelectorAll("p").forEach(p => p.remove())
        mass_display.querySelectorAll("p").forEach(p => p.remove())

//new space

        lenght_display.append(create_lenght_element(save_value))
        volume_display.append(create_volume_element(save_value))
        mass_display.append(create_mass_element(save_value))

        input_number.value = ""


    }
})

function create_lenght_element(value) {
    
    let input_value = value
    let conversion_1 = parseFloat((input_value * 3.281).toFixed(2))
    let conversion_2 = parseFloat((input_value / 3.281).toFixed(2))


    const div_lenght = document.createElement("p")
    div_lenght.textContent = ` ${input_value} Meters = ${conversion_1} Feet | ${input_value} Feet = ${conversion_2} Meters`

    return div_lenght
}

function create_volume_element(value) {

    let input_value = value
    let conversion_1 = parseFloat((input_value * 0.264).toFixed(2))
    let conversion_2 = parseFloat((input_value / 0.264).toFixed(2))
    

    const div_vol = document.createElement("p")
    div_vol.textContent = ` ${input_value} Liters = ${conversion_1} Gallons | ${input_value} Gallons = ${conversion_2} Liters`

    return div_vol;
}

function create_mass_element(value) {

    let input_value = value
    let conversion_1 = parseFloat((input_value * 2.204).toFixed(2))
    let conversion_2 = parseFloat((input_value / 2.204).toFixed(2))


    const div_mass = document.createElement("p")
    div_mass.textContent = ` ${input_value} Kilos = ${conversion_1} Pounds | ${input_value} Pound = ${conversion_2} Kilos`

    return div_mass
}