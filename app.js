'use strict';
//below is the async function for how you call an API in javascript--PRACTICE (for a get request, change post to get); javascript does not wait for asynchronous code. Async code takes time to load; those lines of code are skipped until they're done doing what they need to do. Other code that is global will be looked at next and it will come back around to async code.//
async function getKey (){
    try { console.log("getting data from render")
        const res = await fetch ("https://proxy-key-sgmb.onrender.com/get-key3", {method: "POST"})
        if (!res.ok) throw new Error ("did not get key")
        const data = await res.json ()
        return data
    } catch (error) {
        console.error (error)
    }
}

async function main (){
    try {
      const apiKey = await getKey () 
      console.log(apiKey) 
    } catch (error) {
        console.error (error)
    }
}
main ()

//put key on page//

//const inputData = document.getElementById("inputData")
//inputData. 
//working on putting my "apikey" on my page into inputData; will update//