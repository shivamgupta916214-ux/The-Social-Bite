

    function filterFood(category) {

        const foods = document.querySelectorAll(".food-list");

        foods.forEach(function(food) {

            if (category === "all") {

                food.style.display = "block";

            } 
            else if (food.classList.contains(category)) {

                food.style.display = "block";

            } 
            else {

                food.style.display = "none";

            }

        });

    }

