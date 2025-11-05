

var array = [{fullName:'abderrahim'},{fullName:'agra'},{fullName:'ilham'},{fullName:'oumaima'}]

// array[array.length] = {fullName:'khalil'}

function addToArray(){

    return array[array.length] = {fullName:document.getElementById('fullName').value}
    
}

function Read(){
    document.getElementById('tableBody').innerHTML = ''
    for(var index = 0 ; index < array.length ; index++){
    document.getElementById('tableBody').innerHTML += `
            <tr>
                <td>${array[index].fullName}</td>
                <td><button>update</button></td>
                <td><button>delete</button></td>
            </tr>
       `
  }
}