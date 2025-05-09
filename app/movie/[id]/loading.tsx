import SkeletonLoader from "@/components/SkeletonLoader"
import { Container } from "@mui/material"

export default function Loading() {
    return (
        <Container maxWidth="xl">
            <SkeletonLoader type="detail" />
        </Container>
    )
}
