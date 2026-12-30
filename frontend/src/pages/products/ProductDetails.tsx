import { useParams } from "react-router-dom";
import PlaceholderPage from "../../components/common/PlaceholderPage";

export default function ProductDetails() {
    const { id } = useParams();

    return (
        <PlaceholderPage
            title={`Produit ${id}`}
            description="Découvrez les informations détaillées de ce produit."
        />
    );
}