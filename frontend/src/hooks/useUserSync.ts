import { useAuth, useUser} from "@clerk/react";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { syncUser } from "../lib/api";

function useUserSync() {
    const {isSignedIn} = useAuth();
    const { user } = useUser();
    const {mutate:synUserMutation, isPending, isSuccess}= useMutation({mutationFn:syncUser});

    useEffect(() => {
        if(isSignedIn && user && !isPending && !isSuccess){
            const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses?.[0]?.emailAddress;
            if (!email) return;

            synUserMutation({
                email,
                name: user.fullName || user.firstName || "User",
                imageUrl: user.imageUrl,
            });
        }
    }, [isSignedIn, isPending, user , synUserMutation, isSuccess])
    return{ isSynced : isSuccess };
}

export default useUserSync;