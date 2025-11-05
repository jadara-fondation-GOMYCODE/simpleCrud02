

var array = [{fullName:'abderrahim'},{fullName:'agra'},{fullName:'ilham'},{fullName:'oumaima'}]

// array[array.length] = {fullName:'khalil'}

function addToArray(){
    array[array.length] = {fullName:document.getElementById('fullName').value}
    Read()
}

function Read(){
    document.getElementById('tableBody').innerHTML = ''
    for(var index = 0 ; index < array.length ; index++){
    document.getElementById('tableBody').innerHTML += `
            <tr>
                <td>${array[index].fullName}</td>
                <td><button onclick='Update(${index})' >update</button></td>
                <td><button>delete</button></td>
            </tr>
       `
  }
}

function Update(index){
    array[index].fullName = prompt('what is the updated name ?')
    Read()
}