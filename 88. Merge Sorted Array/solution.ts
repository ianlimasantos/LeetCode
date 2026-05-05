function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    let helper = 0;
    let counter = 0;

    for(let i = m ; i < (m+n); i++, counter++){
        nums1[i] = nums2[counter];
    }

    for(let k = 0; k < nums1.length; k++){
        for(let i = 0; i < nums1.length - 1; i++){
            if(nums1[i] > nums1[i+1]){
                helper = nums1[i];
                nums1[i] = nums1[i+1];
                nums1[i+1] = helper;
            }
        }
    }
};