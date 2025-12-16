
export const PointBadge = ({ type = "success" }: { type?: "success" | "warning" }) => {
    if (type === "success") {
        return (
            <div
                style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '4px',
                    background: 'linear-gradient(177.43deg, #5C8FF7 10.06%, #276AEE 62.94%)',
                    borderImageSource: 'linear-gradient(90deg, #68B0EA 13.08%, #9DD0FD 48.25%, #68B0EA 86.05%)',
                    borderImageSlice: 1
                }}
            />
        )
    }

    if (type === "warning") {
        return (
            <div
                style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '4px',
                    background: 'linear-gradient(177.43deg, #F7E85C 10.06%, #CC7B1F 62.94%)',
                    borderImageSource: 'linear-gradient(90deg, #EAB468 13.08%, #FDE59D 48.25%, #EAB468 86.05%)',
                    borderImageSlice: 1
                }}
            />
        )
    }
}
