import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

function PaymentSuccess() {
    const [params] = useSearchParams();

    useEffect(() => {
        const reference = params.get("reference");

        fetch(`http://localhost:5000/api/payment/verify/${reference}`);
    }, []);

    return <h1>Pagamento confirmado</h1>
}

export default PaymentSuccess;