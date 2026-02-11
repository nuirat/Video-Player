/*  
    This function will be used to convert a number to a duration like:
        232 => 3:52
    In [MM : SS] formate.
*/
export const convertNumberToDuration = (number) => {
    if (number) {
        const hours = number / 60;
        const minute = hours.toString().split('.')[0];
        const percent = parseInt(hours.toString().split('.')[1].slice(0, 2));
        const seconds = Math.ceil((60 * percent) / 100);

        if (parseInt(minute) < 10 && seconds < 10) {
            return `0${minute}:0${seconds}`;
        }

        if (parseInt(minute) < 10) {
            return `0${minute}:${seconds}`;
        }

        if (seconds < 10) {
            return `${minute}:0${seconds}`;
        }

        return `${minute}:${seconds}`
    }
};