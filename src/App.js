import Compteur from './Compteur';
import MessageBouton from './MessageBouton';
import FormulaireNom from './FormulaireNom';    
import CompteurEffet from './CompteurEffet';  


function App() {
  return (
    <div className="App">
      <h1>Compteur</h1>
      <Compteur />
      <h1>Message Bouton</h1>
      <MessageBouton />
      <h1>Formulaire Nom</h1>
      <FormulaireNom />
      <h1>Compteur avec Effet</h1>
      <CompteurEffet />
    </div>
  );
}

export default App;