import os

data = []

def storeData(file):
  with open(file, "r") as f:
    for line in f:
      # createDomain = f"CREATE (domain:{line.strip()});"
      # createSubDomain = f"CREATE (subDomain:{line.strip()});"
      # createTopic = f"CREATE (topic:{line.strip()});"
      relationships = f"MATCH (n:Biotechnology),(m:{line.strip()}) MERGE (m)-[r:PREREQUISITES]->(n)"

      data.append(relationships)
  return data

def writeData(datas):
  f = open("cypherQuery.txt", "a")
  for data in datas:
    f.write(f"{data}\n")
  f.close()
  # f = open("cypherQuery.txt", "r")
  # print(f.read())
  # f.close()

storeData("elem.txt")
writeData(data)