export default function Termekkartya({ nev, ar, akcio, keszlet, ertekeles }){
    
    return(
        <div style={{border: '1px solid gray',padding: 20,borderRadius: 10, mwidth: 250,position: 'relative'}}>
             {akcio > 0 && (
                <span style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    backgroundColor: 'red',
                    color: 'white',
                    padding: 5
                }}>
                    -{akcio}%
                </span>
            )}

            <h2>{nev}</h2>

            {akcio > 0 ? (
                <div>
                    <span style={{ textDecoration: 'line-through' }}>
                        {ar} Ft
                    </span>

                    <span style={{ color: 'red', marginLeft: 10 }}>
                        {akciosAr} Ft
                    </span>
                </div>
            ) : (
                <p>{ar} Ft</p>
            )}

            <p>Készlet: {keszlet} db</p>
            <p>Értékelés: {ertekeles} / 5</p>

        </div>
    )
}