body { margin:0; font-family:sans-serif; line-height:1.6; }
header { background:#111827; color:white; padding:10px; }
nav { display:flex; justify-content:space-between; align-items:center; }
nav ul { list-style:none; display:flex; gap:15px; margin:0; padding:0; }
nav a { color:white; text-decoration:none; }

section { padding:40px; }
.project-grid { display:grid; gap:20px; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); }
.card { padding:20px; background:#f3f4f6; border-radius:8px; }

form { display:flex; flex-direction:column; gap:10px; max-width:400px; }
input, textarea { padding:10px; border:1px solid #ccc; border-radius:5px; }
button { padding:10px; background:#6366f1; color:white; border:none; border-radius:5px; cursor:pointer; }

/* Responsive nav */
@media (max-width:768px){ nav ul{flex-direction:column;} }