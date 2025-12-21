import { cn } from "@/lib/utils"

const Button = ({ className, variant, size, ...props }: any) => {
    return (
        <button
            className={cn("bg-linear-to-b from-[#7180DF] to-[#2C49FF] text-white hover:opacity-90 border border-[#1556D84D] rounded-[120px] px-[20px] py-[12px] gap-[10px] text-[10px] flex-shrink-0", className)}
            {...props}
        />
    )
}

export default Button 
