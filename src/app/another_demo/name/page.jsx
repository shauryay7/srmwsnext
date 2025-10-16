export default function NamePage({searchParams}){
    const name = searchParams.name  || 'No name provided'
    return(
        <div>
            <h3>name Display</h3>
            <p>hello,{name}!</p>
        </div>
    
    );
}