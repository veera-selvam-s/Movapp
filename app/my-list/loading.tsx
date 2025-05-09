import SkeletonLoader from "@/components/SkeletonLoader"
import { Container, Box } from "@mui/material"

export default function Loading() {
    return (
        <Container maxWidth="xl" sx={{ py: 6 }}>
            <Box sx={{ mb: 6 }}>
                <SkeletonLoader type="text" width={200} height={50} />
            </Box>
            <SkeletonLoader type="grid" count={10} />
        </Container>
    )
}
