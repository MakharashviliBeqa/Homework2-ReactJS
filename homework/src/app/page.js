import { PRODUCTS } from "@/lib/products_data";
import styles from "./page.module.css";
import Image from "next/image";

export default function Home() {
    const secretNumber = 1234;
    console.log("home components", secretNumber);

    return (
        <div className={styles.container}>
            {PRODUCTS.map(product => (
                <section key={product.id} className={styles.itemContainer}>
                    <Image src={product.image} alt={product.title} className={styles.image}
                           width={100}
                           height={100}
                    />
                    <h3 className={styles.title}>{product.title}</h3>
                    <h5 className={styles.price}>{product.price}</h5>
                </section>
            ))}
        </div>
    );
}