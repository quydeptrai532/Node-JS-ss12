export default function PTIT_CNTT03_IT104_Session12_Bai05() {
    const user = {
        firstName: 'Quyd',
        lastName: 'Z'
    };

    const formatName = (user: { firstName: string; lastName: string }) => {
        return `${user.firstName} ${user.lastName}`;
    };
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '20px'
            }}
        >
            <h2
                style={{
                    fontSize: '20px',
                    color: '#333',
                    backgroundColor: '#f0f0f0',
                    padding: '10px 20px',
                    borderRadius: '5px'
                }}
            >
                Họ và tên : {formatName(user)}{' '}
            </h2>
        </div>
    );
}