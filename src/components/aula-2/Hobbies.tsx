const hobbies = ['Programar', 'Jogar', 'Assistir séries', 'Ouvir música', 'Estudar'];

export const Hobbies = () => {

const [hobbyPreferido, ...outrosHobbies] = hobbies;

const novosHobbies = ["Festas"];

const meusHobbies = [...outrosHobbies, ...novosHobbies]

return (
    <>
        <p>Estes são os meus hobbies:</p>
        <ul className="list-disc pl-10">
             <li className="font-bold">{hobbyPreferido}</li>
            {meusHobbies.map((meusHobbies, i) => (
                <li key={`hobby-${i}`}>{meusHobbies}</li>
            ))}
        </ul>
    </>
)};