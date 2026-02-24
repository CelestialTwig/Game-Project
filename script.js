
const _supabase = supabase.createClient('https://qzgvauyodjftqiufcazg.supabase.co', 'sb_publishable_fuCXTBNZO5gxqXFk4uIbDA_PKZ7ScHZ');

const wall = document.getElementById('wall');
const input = document.getElementById('msgInput');
const postBtn = document.getElementById('postBtn');
const shuffleBtn = document.getElementById('shuffleBtn');

let allMessages = []; 


async function loadNotes() {
    const { data, error } = await _supabase
        .from('messages')
        .select('*');

    if (data) {
        allMessages = data;
        renderWall(allMessages);
    }
}


function renderWall(list) {
    wall.innerHTML = ''; 
    list.forEach(msg => {
        const noteDiv = document.createElement('div');
        noteDiv.classList.add('note');
        
        // This handles the long text better
        noteDiv.textContent = msg.content; 
        
        noteDiv.onclick = () => noteDiv.classList.toggle('revealed');
        wall.appendChild(noteDiv);
    });
}


postBtn.onclick = async () => {
    const text = input.value.trim();
    if (!text) return;

    const { error } = await _supabase
        .from('messages')
        .insert([{ content: text }]);

    if (!error) {
        input.value = '';
        loadNotes(); 
    }
};


shuffleBtn.onclick = () => {
   
    allMessages.sort(() => Math.random() - 0.5);
    renderWall(allMessages);
};

input.oninput = () => {
    document.getElementById('charCount').innerText = input.value.length + " karakter";
};


loadNotes();