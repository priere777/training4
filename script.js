// レシピのダミーデータ（実際のアプリではAPIから取得します）
const recipes = [
    // 既存のレシピに image プロパティと link プロパティを修正・追加
    { id: 1, name: "鶏肉と玉ねぎの照り焼き", ingredients: ["鶏肉", "玉ねぎ", "醤油", "みりん", "砂糖"], 
      link: "https://example.com/teriyaki", 
      image: "https://via.placeholder.com/300x200?text=TeriyakiChicken" },
      
    { id: 2, name: "豚肉の生姜焼き", ingredients: ["豚肉", "生姜", "醤油", "酒"], 
      link: "https://example.com/shogayaki", 
      image: "https://via.placeholder.com/300x200?text=PorkShogayaki" },
      
    { id: 3, name: "キャベツとひき肉のスープ", ingredients: ["キャベツ", "ひき肉", "人参", "コンソメ"], 
      link: "https://example.com/soup", 
      image: "https://via.placeholder.com/300x200?text=CabbageSoup" },
      
    { id: 4, name: "簡単なオムライス", ingredients: ["卵", "ご飯", "鶏肉", "玉ねぎ", "ケチャップ"], 
      link: "https://example.com/omurice", 
      image: "https://via.placeholder.com/300x200?text=Omurice" },
      
    { id: 5, name: "きのこと鶏肉のアヒージョ", ingredients: ["鶏肉", "きのこ", "ニンニク", "オリーブオイル"], 
      link: "https://example.com/ajillo", 
      image: "https://via.placeholder.com/300x200?text=Ajillo" },
    
    { id: 6, name: "麻婆豆腐", ingredients: ["豆腐", "豚ひき肉", "ネギ", "豆板醤", "生姜", "ニンニク"], 
      link: "https://example.com/mabo", 
      image: "https://via.placeholder.com/300x200?text=MaboTofu" },
      
    { id: 7, name: "鮭のムニエル", ingredients: ["鮭", "バター", "小麦粉", "レモン"], 
      link: "https://example.com/meuniere", 
      image: "https://via.placeholder.com/300x200?text=SalmonMeuniere" },
      
    { id: 8, name: "ほうれん草とベーコンのパスタ", ingredients: ["パスタ", "ほうれん草", "ベーコン", "ニンニク", "生クリーム"], 
      link: "https://example.com/pasta", 
      image: "https://via.placeholder.com/300x200?text=SpinachPasta" },
      
    { id: 9, name: "筑前煮", ingredients: ["鶏肉", "ごぼう", "人参", "れんこん", "しいたけ", "醤油", "だし"], 
      link: "https://example.com/chikuzenni", 
      image: "https://via.placeholder.com/300x200?text=Chikuzenni" },
      
    { id: 10, name: "海老とブロッコリーのマヨ炒め", ingredients: ["海老", "ブロッコリー", "マヨネーズ", "酒"], 
      link: "https://example.com/ebi", 
      image: "https://via.placeholder.com/300x200?text=ShrimpBroccoli" },
]; 

// ... （この下の performSearch 関数以降は変更しません）

// DOM要素の取得
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsArea = document.getElementById('resultsArea');

// 初期表示
displayRecipes(recipes);

// レシピを表示する関数
function displayRecipes(recipesToDisplay) {
    // 既存のコンテンツをクリア
    resultsArea.innerHTML = ''; 

    if (recipesToDisplay.length === 0) {
        resultsArea.innerHTML = '<div class="no-results">該当するレシピが見つかりませんでした。</div>';
        return;
    }

    recipesToDisplay.forEach(recipe => {
        // レシピカード全体を作成
        const card = document.createElement('div');
        card.className = 'recipe-card';

        // --- ★画像表示の追加 (ここから) ---
        const imageElement = document.createElement('img');
        imageElement.src = recipe.image;
        imageElement.alt = recipe.name; // 画像が表示されない場合のテキスト
        imageElement.className = 'recipe-image';
        card.appendChild(imageElement);
        // --- ★画像表示の追加 (ここまで) ---

        // レシピ名
        const title = document.createElement('h3');
        title.textContent = recipe.name;
        card.appendChild(title);

        // 主な材料
        const ingredients = document.createElement('p');
        ingredients.innerHTML = `<strong>主な材料:</strong> ${recipe.ingredients.join(', ')}`;
        card.appendChild(ingredients);

        // --- ★詳細を見るリンクの修正 (ここから) ---
        const link = document.createElement('a');
        link.textContent = '詳細を見る';
        link.href = recipe.link; // レシピデータからリンクを設定
        link.target = '_blank'; // 新しいタブで開く
        card.appendChild(link);
        // --- ★詳細を見るリンクの修正 (ここまで) ---

        resultsArea.appendChild(card);
    });
}