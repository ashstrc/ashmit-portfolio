export const domains=[
 {id:'ai',name:'AI & Data',color:'#d9a45f',angle:-90},
 {id:'web',name:'Full-stack',color:'#68b9dc',angle:-30},
 {id:'systems',name:'Systems & Tools',color:'#a79adb',angle:30},
 {id:'graphics',name:'Graphics',color:'#79c4a9',angle:90},
 {id:'cs',name:'Computer Science',color:'#d69ba9',angle:150},
 {id:'automation',name:'Automation',color:'#a6b8df',angle:210}
];
export const evidence={
 doc:['DocuMind-AI','/projects/documind-ai','Project'],
 med:['Medical QA Chatbot','/projects/medical-qa-chatbot','Project'],
 poxy:['POXY','/projects/poxy','In development'],
 kardo:['KarDO','/projects/kardo','In development'],
 rak:['Rakshak-IFF','/projects/rakshak-iff','R&D concept'],
 amrutam:['Amrutam','/projects/amrutam','Release candidate'],
 dukaan:['DukaanOS','/projects/dukaanos','Release candidate'],
 portfolio:['AK Portfolio','/','Website'],
 path:['Find a Way','/lab/pathfinding','Experiment'],
 neural:['Teach a Machine','/lab/neural','Experiment'],
 physics:['Forces in Motion','/lab/physics','Experiment'],
 semantic:['Beyond the Words','/lab/semantic','Experiment'],
 shader:['Light, in Code','/lab/shader','Experiment'],
 crypto:['Trust, by Design','/lab/crypto','Experiment']
};
const rows=[
 ['python','Python','ai','Applied Python for document processing, retrieval and desktop automation.',['doc','med','poxy']],
 ['ml','Machine Learning','ai','Classification and model evaluation; the lab demonstrates backpropagation on synthetic data.',['med','neural']],
 ['nlp','NLP','ai','Text processing and semantic information retrieval.',['doc','med','semantic']],
 ['llm','LLM Integration','ai','Local and API-backed language model integration.',['doc','poxy','kardo']],
 ['sentence','Sentence Transformers','ai','Text embeddings in document and medical question retrieval.',['doc','med']],
 ['faiss','FAISS','ai','Vector indexing for local document retrieval.',['doc']],
 ['ocr','OCR','ai','Extracting text from scanned documents.',['doc']],
 ['ollama','Ollama','ai','Local model serving for document question answering.',['doc']],
 ['sklearn','Scikit-learn','ai','Listed in the existing toolkit; dedicated project evidence is not yet linked.',[]],
 ['pandas','Pandas','ai','Listed in the existing toolkit; dedicated project evidence is not yet linked.',[]],
 ['numpy','NumPy','ai','Listed in the existing toolkit; dedicated project evidence is not yet linked.',[]],
 ['streamlit','Streamlit','ai','Python-based interactive interfaces for medical retrieval.',['med']],
 ['react','React','web','Component-based interfaces and client-side routing.',['portfolio']],
 ['js','JavaScript','web','Browser interaction, state, numerical computation and web interfaces.',['portfolio','path','neural','physics','semantic','shader','crypto']],
 ['node','Node.js','web','JavaScript server runtime used by the portfolio backend.',['portfolio']],
 ['express','Express','web','Listed in the existing toolkit; dedicated project evidence is not yet linked.',[]],
 ['django','Django REST','web','Listed in the existing toolkit; dedicated project evidence is not currently linked.',[]],
 ['mongo','MongoDB','web','Listed in the existing toolkit; dedicated project evidence is not yet linked.',[]],
 ['rest','REST APIs','web','Web application interfaces and integration.',['portfolio','amrutam','dukaan']],
 ['html','HTML & CSS','web','Responsive layouts, typography and theme-aware interfaces.',['portfolio']],
 ['git','Git & GitHub','systems','Version control and public source-code history.',['portfolio','doc','med']],
 ['linux','Linux','systems','Development environment and command-line tooling.',[]],
 ['postman','Postman','systems','Listed in the existing toolkit; dedicated project evidence is not yet linked.',[]],
 ['esp','ESP32','systems','Embedded communication concept using ESP32-S3.',['rak']],
 ['cpp','C++','systems','Embedded development concept; not presented as a completed device.',['rak']],
 ['webgl','WebGL','graphics','GPU rendering with a fullscreen fragment pipeline.',['portfolio','shader']],
 ['glsl','GLSL','graphics','Procedural effects and editable fragment shaders.',['portfolio','shader']],
 ['canvas','Canvas 2D','graphics','Interactive algorithm, learning and physics visualizations.',['path','neural','physics']],
 ['audio','Web Audio','graphics','Synthesized ambient audio and spectrum visualization.',['portfolio']],
 ['algorithms','Graph algorithms','cs','A*, Dijkstra, BFS and DFS on editable grids.',['path']],
 ['vectors','Vector retrieval','cs','Cosine similarity and ranking; lab uses handcrafted concept vectors.',['doc','med','semantic']],
 ['crypto','Web Crypto','cs','SHA-2 hashing, AES-GCM and RSA-OAEP demonstrations.',['crypto']],
 ['physics','Numerical physics','cs','Fixed-step integration and impulse collision simulation.',['physics']],
 ['playwright','Playwright','automation','Browser automation in desktop assistance.',['poxy']],
 ['oauth','OAuth','automation','Explored for connected application workflows.',['kardo']],
 ['workflow','Workflow automation','automation','Conversational automation and desktop workflows under development.',['kardo','poxy']],
 ['speech','Speech recognition','automation','Voice interaction in the ongoing desktop assistant.',['poxy']]
];
export const skills=rows.map(([id,name,domain,description,refs])=>({id,name,domain,description,refs}));
export const relatedPairs=[['python','nlp'],['python','ml'],['python','streamlit'],['nlp','sentence'],['sentence','vectors'],['faiss','vectors'],['llm','ollama'],['ocr','python'],['react','js'],['js','node'],['react','html'],['node','express'],['django','rest'],['js','webgl'],['webgl','glsl'],['js','canvas'],['js','audio'],['canvas','physics'],['canvas','algorithms'],['ml','vectors'],['playwright','python'],['speech','python'],['oauth','workflow'],['workflow','llm'],['esp','cpp'],['git','linux'],['js','crypto']];
export function filterSkills(query='',domain='all'){const q=query.trim().toLowerCase();return skills.filter(s=>(domain==='all'||s.domain===domain)&&(!q||[s.name,s.description,...s.refs.map(r=>evidence[r][0])].join(' ').toLowerCase().includes(q)));}
export function related(id){return relatedPairs.filter(p=>p.includes(id)).map(p=>p.find(x=>x!==id)).map(id=>skills.find(s=>s.id===id));}
