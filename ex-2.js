// Exercise #2: Promotion Conditions

// Start coding here
let lastMonthPaidMoreThan4000 = true;
let isWeekday = true;
let hasBoughtProductFromITCategory = true;
hasBoughtProductFromITCategory = false;

let hasAttendedDiscountEvent = true;

let isPlatinum  = true;
isPlatinum = false;

let hasPromotion = ((lastMonthPaidMoreThan4000 && isWeekday) && 
                   !(hasBoughtProductFromITCategory && hasAttendedDiscountEvent)) 
                   || isPlatinum;

console.log(hasPromotion);
