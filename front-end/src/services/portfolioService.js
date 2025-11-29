export const fetchPortfolioSectionData = async (username) => {
    const API_URL = `http://localhost:3000/api/portfolioTemplate/${username}`;

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            // Handle HTTP errors like 404 or 500
            throw new Error(`Failed to fetch portfolio. Status: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success) {
            // Handle errors reported by the API itself
            throw new Error(result.message || 'API returned an unsuccessful status.');
        }

        return result.data; // Return the nested data object
    
    } catch (error) {
        console.error("Error fetching portfolio data:", error);
        // Re-throw the error to be caught by the component
        throw error;
    }
};


export const fetchPortfolioContent = async (username) => {
    const API_URL = `http://localhost:3000/api/portfolio/${username}`;

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            // Handle HTTP errors like 404 or 500
            throw new Error(`Failed to fetch portfolio content. Status: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success) {
            // Handle errors reported by the API itself
            throw new Error(result.message || 'API returned an unsuccessful status for content.');
        }

        return result.data; // Return the nested data object
    
    } catch (error) {
        console.error("Error fetching portfolio content:", error);
        // Re-throw the error to be caught by the component
        throw error;
    }
};



