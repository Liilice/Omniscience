import wikipedia
from io import StringIO
import json
import os

def get_array_list(data):
    with open(data, 'r') as f:
        nonExistant = ""
        existant = ""
        for line in f:
            elem = line.strip()
            text = ""
            if(":" in elem):
                text = elem.split(":")[0]
            elif("(" in elem):
                text = elem.split("(")[0]
            else:
                print(elem)
                text = elem
            try:
                wikipedia_page = wikipedia.WikipediaPage(text).content
                if(wikipedia_page):
                    existant += text + "\n"
            except wikipedia.exceptions.PageError:
                # print(f"La page '{line}' n'existe pas. Passage à l'élément suivant.")
                nonExistant += line.strip()+"\n"
                continue
            except wikipedia.exceptions.DisambiguationError as e:
                # print(f"La page '{line}' est ambiguë. Suggestions : {e.options}")
                continue
            except Exception as e:
                # print(f"Erreur inattendue pour la page '{line}'")
                # print("\n")
                continue
            
    # output_dir = "data"
    # os.makedirs(output_dir, exist_ok=True)

    # with open(os.path.join(output_dir, f"test.txt"), "w", encoding="utf-8") as f:
    #     json.dump(existant, f, ensure_ascii=False, indent=3)

    return existant

# print(get_array_list('doc.txt'))
print(get_array_list('neo4j/dataset/knowledgeTree.txt'))

