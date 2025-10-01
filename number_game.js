function hide_start(){
    start_contain.style.display = "none"
    intro.style.display = "none"
}
function show_start(){
    start_contain.style.display = "flex"
    intro.style.display = "block"
}
function show_diff(){
    hide_start()
    select_diff.style.display = "block"
    buttons.style.display = "flex"
}
function hide_diff(){
    select_diff.style.display = "none"
    buttons.style.display = "none"
}
function show_main(){
    senku_contain.style.display = "block"
    form.style.display = "block"
    enter_contain.style.display = "block"
    pick_a_num.style.display = "block"
    tries_contain.style.display = "block"
}
function hide_main(){
    senku_contain.style.display = "none"
    form.style.display = "none"
    enter_contain.style.display = "none"
    pick_a_num.style.display = "none"
    tries_contain.style.display = "none"
    hint.style.opacity = "0"
}
function set_easy(){
    number = Math.floor(Math.random() * 10) + 1
}
function set_medium(){
    number = Math.floor(Math.random() * 100) + 1
}
function set_hard(){
    number = Math.floor(Math.random() * (500 - (-500) + 1)) + (-500)
}
function set_tries(){
    tries.textContent = "Tries: "+tries_num

}
function decrease_tries(){
    tries_num--
    tries.textContent = "Tries: "+tries_num
}
function update_hint(){
    if(hint.style.opacity === "0"){
        hint.style.opacity = "1"
    }
    if(parseInt(textbox.value) < number){
        hint.textContent = "The number is greater than "+textbox.value;
    }
    else if(parseInt(textbox.value) > number){
        hint.textContent = "The number is less than "+textbox.value;
    }
}
function show_end(){
    end_top.style.display = "block"
    end_text.style.display = "block"
    again_contain.style.display = "block"
}
function hide_end(){
    end_top.style.display = "none"
    end_text.style.display = "none"
    again_contain.style.display = "none"
}
function you_win(){
    end_top.textContent = "Congratulations!"
    if(attempts === 1){
        end_text.textContent = "You won in "+attempts+" try!"

    }
    else{
        end_text.textContent = "You won in "+attempts+" tries!"

    }
    show_end()
}
function you_lose(){
    end_top.textContent = "Aw, man..."
    end_text.innerHTML = "You lost!<br>The number was "+number
    show_end()
}

let number

let tries_num

let attempts

hint.style.opacity = "0"

start = document.getElementById("start")
start_contain = document.getElementById("start_contain")
intro = document.getElementById("intro")
select_diff = document.getElementById("select diff")
buttons = document.getElementById("buttons")
senku_contain = document.getElementById("senku_contain")
form = document.getElementById("form")
enter_contain = document.getElementById("enter_contain")
enter = document.getElementById("enter")
pick_a_num = document.getElementById("pick_a_num")
easy = document.getElementById("easy")
medium = document.getElementById("medium")
hard = document.getElementById("hard")
textbox = document.getElementById("textbox")
tries_contain = document.getElementById("tries_contain")
tries = document.getElementById("tries")
hint = document.getElementById("hint")
end_top = document.getElementById("end_top")
end_text = document.getElementById("end_text")
again_button = document.getElementById("again")
again_contain = document.getElementById("again_contain")


start.addEventListener("click", show_diff)

easy.addEventListener("click", function(){
    pick_a_num.textContent = "Pick a number from 1 to 10"
    tries_num = 5
    attempts = 0
    set_tries()
    set_easy()
    hide_diff()
    show_main()
    console.log(number)
})
medium.addEventListener("click", function(){
    pick_a_num.textContent = "Pick a number from 1 to 100"
    tries_num = 7
    attempts = 0
    set_tries()
    set_medium()
    hide_diff()
    show_main()
    console.log(number)
})
hard.addEventListener("click", function(){
    pick_a_num.textContent = "Pick a number from -500 to 500"
    tries_num = 10
    attempts = 0
    set_tries()
    set_hard()
    hide_diff()
    show_main()
    console.log(number)
})

enter.addEventListener("click", function(){
    if(textbox.value !== ""){
        attempts++
        if(parseInt(textbox.value) === number){
            hide_main()
            you_win()
        }
        else{
            decrease_tries()
            update_hint()
            if(tries_num === 0){
                hide_main()
                you_lose()
            }
        }
        textbox.value = ""
    }
})
textbox.addEventListener("keydown", function(e){
    if(e.keyCode === 13){
        e.preventDefault()
        enter.click()
    }
})
again_button.addEventListener("click", function(){
    hide_end()
    show_start()
})