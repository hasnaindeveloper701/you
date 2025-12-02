const supabaseUrl = 'https://zqmzvqtuuxwqwlyjaiyk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpxbXp2cXR1dXh3cXdseWphaXlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NTc1NTgsImV4cCI6MjA3ODQzMzU1OH0._YNbTcoForVSsHp7Ib0cY-Yx8wHSX5gkdqmb0I816-o'
const client = supabase.createClient(supabaseUrl, supabaseKey)

console.log(client);



let googleLogin = document.getElementById('google')




googleLogin.addEventListener('click', async ()=>{


const { data, error } = await client.auth.signInWithOAuth({
  provider: 'google',
options: {
    redirectTo: 'http://localhost:3000'
  }



})

if(error){
console.log('error ===>',error.message );

    
}else{
   console.log('data =====>' , data);

}




})


async function a(){

    const { data, error } = await client.auth.getSession()


    if(error){
        console.log('error');
        
    }else{
        console.log('data' , data);
        
    }
    
}