// Script to autosave forms.
// Written by Ronav 
// No need to edit in future years.
// Forms of different comms will not interfere with each other, seperate save will be created for any forms the user opens

//  window.location.replace("/registrationsclosed.html")
// document.body.innerHTML = "Form closed.."

let Path = window.location.pathname.replace(".html","").replace("/","").toLocaleLowerCase()
let SaveData = JSON.parse(window.localStorage.getItem("munformsave") || "{}")


let Fields = document.querySelectorAll('input, select, textarea')
// If any other element type is added in the future , remember to add here to save those fields

function AttemptLoad() {
    if (Path.includes("form")) {
        let Data = SaveData[Path]

        if (!Data) {return}

        let i = 0
        Fields.forEach(element => {
            element.value = Data[i]
            i++
        });
        console.log("Load complete")

    }
}


function AttemptSave() {
    let SaveList = []
    Fields.forEach(element => {
        SaveList.push(element.value)
    });
    SaveData[Path] = SaveList
    window.localStorage.setItem("munformsave", JSON.stringify(SaveData))
    console.log("Save complete")
}

setInterval(() => {
    AttemptSave()
}, 1000);


AttemptLoad()
// window.location.replace("/registrationsclosed.html")

let Desc = document.querySelector(".descpog")
if (Desc) {
    Desc.innerHTML += `   <li class="haha">Form will autosave to device</li>                 <a href="#" class="clearform">Clear Form</a>
`
    document.querySelector(".clearform").addEventListener("click",()=>{
        if (confirm("Are you sure you want to clear the form?")) {
            Fields.forEach(element => {element.value = ""})
            SaveData[Path] = []
            window.localStorage.setItem("munformsave", JSON.stringify(SaveData))
            window.location.reload()
        }
    })
}

// NOTE : Changing the order of fields will cause the data to save in that order. It is not recommended to change the order once form has been released.
