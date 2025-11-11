interface HelloWorldProps {
    obj: {
        name: string;
        age: number;
        color: string;
        title?: string
    }
}
export const HelloWorld = ({ obj }: HelloWorldProps) => {
    const { name, age, color, title = 'Hola Mundo' } = obj;
    console.log(obj)
    return (
        <div className="App">
            <h1>{title}</h1>
            <h2>hello {name}</h2>
            <h2>hello {color}</h2>
            <h2>hello {age}</h2>
        </div>
    );
}

