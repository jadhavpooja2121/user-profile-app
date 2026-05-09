import { useSelector } from 'react-redux';

export default function UserCard() {
    const cardStyle = {
        marginTop: '20px',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        backgroundColor: '#fff'
    }

    const name = useSelector((state) => state.user.responseData?.username || 'Guest');

    return (
        <div style={cardStyle}>
            <h1>WELCOME: {name}</h1>
        </div>
    )
}
