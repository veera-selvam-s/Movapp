import SkeletonLoader from "@/components/SkeletonLoader"
import { Container, Box } from "@mui/material"

export default function Loading() {
    return (
        <Container maxWidth="xl" sx={{ py: 6 }}>
            <Box sx={{ mb: 6, display: "flex", justifyContent: "space-between" }}>
                <Box>
                    <SkeletonLoader type="text" width={300} height={50} />
                </Box>
                <Box>
                    <SkeletonLoader type="text" width={150} height={40} />
                </Box>
            </Box>
            <SkeletonLoader type="grid" count={20} />
        </Container>
    )
}
