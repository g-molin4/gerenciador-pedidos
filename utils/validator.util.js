class Validator{
    dateValidator(date){
        const checkDate= new Date(date)
        return checkDate instanceof Date && !isNaN(checkDate);
    }
    // floatFields(floatVal){
    //     return typeof(floatVal)==;
    // }
}

export default new Validator();