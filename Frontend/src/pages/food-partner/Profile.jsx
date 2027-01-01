
useEffect(() => {
    const fetchData = async () => {
        try {
            if (!id) {
                throw new Error("Food partner ID is missing.");
            }

            const response = await axios.get(
                `https://foodinsta-backend.onrender.com/api/food-partner/${id}`,
                { withCredentials: true }
            );

            const partnerData =
                response.data.foodPartner ||
                response.data;

            if (!partnerData?._id) {
                throw new Error("Invalid food partner response.");
            }

            setPartner(partnerData);
            setFoodItems(partnerData.foodItems || []);

            console.log("Profile loaded:", partnerData);

        } catch (error) {
            console.error(
                "Profile fetch error:",
                error.response?.status,
                error.response?.data || error.message
            );

            setPartner(null);
            setFoodItems([]);
        } finally {
            setLoading(false);
        }
    };

    fetchData();
}, [id]);
