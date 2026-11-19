import { useState } from 'react';

function Formulaire() {
  const [nom, setnom] = useState("");
  const [age, setage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log(e);
    alert("bonjour " + nom + " vous avez " + age + " ans");
    setnom("");
    setage("");
  }
  return (
    <div>
      <h2>Formulaire d'inscription</h2>
      <form onSubmit={handleSubmit}>
        <label>Nom:</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => { setnom(e.target.value); console.log(e); }}
          required
        />
        <br />
        <label>Age:</label>
        <input
          type="text"
          value={age}
          onChange={(e) => { setage(e.target.value); console.log(e); }}
          required
        />
        <br />
        <button type="submit">Valider</button>
      </form>
    </div>
  );
}
export default Formulaire;
    

