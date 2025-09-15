import CategoryCard from "./CategoryCard";

const data =[
    {
        id: 0,
        name: "Fresh Juice",
        count: "9 products",
        img: "https://static.vecteezy.com/system/resources/thumbnails/029/824/369/small/assortment-of-fresh-fruit-juice-ai-generative-photo.jpg",
    },
    {
        id: 1,
        name: "Fresh Vegs",
        count: "8 products",
        img: "https://watermark.lovepik.com/photo/20211126/large/lovepik-fresh-fruits-and-vegetables-picture_501120739.jpg",
    },
    {
        id: 2,
        name: "Fresh Fruits",
        count: "10 products",
        img: "https://img.freepik.com/premium-photo/fruit-basket-splash-water-fresh-froots-isolated-black-background-fresh-fruits-group-generative-ai_881307-578.jpg",
    },
    {
        id: 3,
        name: "Canned Goods",
        count: "12 products",
        img: "https://st4.depositphotos.com/13193658/39845/i/450/depositphotos_398457078-stock-photo-groats-water-oil-canned-food.jpg",
    },
    {
        id: 4,
        name: "Fishes",
        count: "5 products",
        img: "https://img.freepik.com/premium-photo/fresh-fish-sea-food_161021-265.jpg",
    },
    {
        id: 5,
        name: "Bread & Bakery",
        count: "6 products",
        img: "https://www.rotellasbakery.com/wp-content/uploads/2014/12/slide1-bg.jpg",
    },
    {
        id: 6,
        name: "Soft Drinks",
        count: "8 products",
        img: "https://www.a2ztaxcorp.com/wp-content/uploads/2021/01/Budget-shock-sugar-tax-on-soft-drink.jpg",
    },
    {
        id: 7,
        name: "Ice Creams",
        count: "8 products",
        img: "https://images.hindi.news18.com/ibnkhabar/uploads/2021/06/choclate-icecream.jpg",
    }
   
]

const Category = () => {
  return (
    <div className="container pt-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.map((el) => (
            <CategoryCard
            key={el.id}
            img={el.img}
            name={el.name}
            count={el.count}
            />
          ))}
        </div>
    </div>
  );
};

export default Category;