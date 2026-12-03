"""Build the Phase 9 suite JSON for the R94 S2 + R94 S3 regression on Beta.

Scope (tester 2026-12-02): own Done stories only (S2 12534/12552/12707/12725/12734,
S3 12561/12773/12791), depth = Smoke + Defect Regression + High, DR = all Done sprint bugs.

usage: python tools/build_regression_r94s23.py <out-suite.json>
"""
import glob, json, re, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

STORIES = {
    'PSM-12534': ('R94 S2', 'Operator - Close Account / Preserve Items (PSM-12534)', 'Preserve Mail Items When an Operator Closes or Requests to Close an Account'),
    'PSM-12552': ('R94 S2', 'Mailbox - AI Summary Notifications (PSM-12552)', 'Stop Sending Push Notifications When an AI Summary Is Ready'),
    'PSM-12707': ('R94 S2', 'Operator - Reports > Closed Accounts (PSM-12707)', 'Closed Accounts Report and Discard for Preserved and Newly Assigned Mail'),
    'PSM-12725': ('R94 S2', 'Mailbox - Storage Fees (PSM-12725)', 'Storage Fees - Start Storage Counting After Store Subscription Reactivation'),
    'PSM-12734': ('R94 S2', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Display Mail Assigned After Store Subscription Closing or Deactivation and Restrict Operations'),
    'PSM-12561': ('R94 S3', 'Mailbox - Registered Agent Email (PSM-12561)', 'Registered Agent - Display Brand Support Email Instead of Store Email'),
    'PSM-12773': ('R94 S3', 'Operator - Mailbox Settings / Sequential Number (PSM-12773)', 'Operator - Sequential Mailbox Number Display'),
    'PSM-12791': ('R94 S3', 'Operator - Customer Details / Print Label (PSM-12791)', 'Operator - Disable Print Customer Label'),
}

# Core flows (Smoke): proposed per story, tester confirms.
CORE = {
    'PSM-12534': ['TC-01', 'TC-02', 'TC-08', 'TC-12', 'TC-14', 'TC-22', 'TC-45'],
    'PSM-12552': ['TC-01', 'TC-02', 'TC-08', 'TC-09', 'TC-25'],
    'PSM-12707': ['TC-01', 'TC-05', 'TC-10', 'TC-11', 'TC-27', 'TC-29', 'TC-38', 'TC-55'],
    'PSM-12725': ['TC-01', 'TC-04', 'TC-05', 'TC-20', 'TC-32'],
    'PSM-12734': ['TC-01', 'TC-02', 'TC-05', 'TC-14', 'TC-15', 'TC-18', 'TC-45', 'TC-65', 'TC-67', 'TC-79'],
    'PSM-12561': ['TC-01', 'TC-04', 'TC-09', 'TC-18'],
    'PSM-12773': ['TC-01', 'TC-02', 'TC-13', 'TC-22', 'TC-25', 'TC-31'],
    'PSM-12791': ['TC-01', 'TC-02', 'TC-13', 'TC-14'],
}

# Native-app cases (iOS / Android builds): not part of a Beta web regression.
NATIVE_APP = {('PSM-12552', t) for t in ['TC-18', 'TC-19', 'TC-20', 'TC-21', 'TC-22', 'TC-23', 'TC-24']} | \
             {('PSM-12707', 'TC-76')} | {('PSM-12561', t) for t in ['TC-15', 'TC-16', 'TC-17']}

AREA_REASON = {
    'PSM-12534': 'Operator close / close-request flow and Closed Accounts preservation changed in R94 S2',
    'PSM-12552': 'AI-summary notification suppression changed in R94 S2',
    'PSM-12707': 'Closed Accounts report rows, counts and Discard changed in R94 S2',
    'PSM-12725': 'Storage counting after subscription reactivation changed in R94 S2',
    'PSM-12734': 'Covered-item display and operation restrictions changed in R94 S2 (rule update 2026-11-26)',
    'PSM-12561': 'Registered Agent email source changed in R94 S3',
    'PSM-12773': 'Mailbox Settings next-number display changed in R94 S3',
    'PSM-12791': 'Customer details header / print label removed in R94 S3',
}

# Defect Regression: Done sprint bugs (+ by-design checks of 12808/12809).
DR = [
    ('DR-PSM-12635', 'PSM-12635', 'PSM-12725', 'Mailbox - Storage Fees (PSM-12725)', 'High',
     '[Mailbox][Functional] check that the system should not charge storage from the original assignment date for items assigned while the account was Closed after it is reopened (PSM-12635)'),
    ('DR-PSM-12761', 'PSM-12761', 'PSM-12698', 'Operator - Assign Mail / Upload (PSM-12698)', 'High',
     '[Operator][Functional] check that operator should see the mailbox number (not "null"/blank) for recipients of deactivated or unsubscribed subscriptions in the assign toast and Upload By Customer (PSM-12761)'),
    ('DR-PSM-12762', 'PSM-12762', 'PSM-12698', 'Operator - Assign Mail / Upload (PSM-12698)', 'High',
     '[Operator][Functional] check that the system should AI-suggest the recipient of a deactivated or unsubscribed subscription on an Active account after Bulk Upload (PSM-12762)'),
    ('DR-PSM-12810', 'PSM-12810', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'High',
     '[Mailbox][API] check that the system should reject a Pickup request for a covered mail item (PSM-12810)'),
    ('DR-PSM-12813', 'PSM-12813', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][UI] check that user should see the subscription restriction (not "no active mailboxes") on Transfer of a covered mail item (PSM-12813)'),
    ('DR-PSM-12814', 'PSM-12814', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'High',
     '[Mailbox][API] check that the system should reject Discard (recycle) of a covered mail item (PSM-12814)'),
    ('DR-PSM-12815', 'PSM-12815', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][API] check that the system should reject Open & Scan on a covered mail item with the subscription error 422 code 9499 (PSM-12815)'),
    ('DR-PSM-12816', 'PSM-12816', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][API] check that the system should reject Return to Sender on a covered mail item with 422 code 9499 (PSM-12816)'),
    ('DR-PSM-12817', 'PSM-12817', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][API] check that the system should reject Consolidate on covered mail items with 422 code 9499 (PSM-12817)'),
    ('DR-PSM-12818', 'PSM-12818', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][API] check that the system should reject Shred on a covered mail item with 422 code 9499 (PSM-12818)'),
    ('DR-PSM-12819', 'PSM-12819', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'High',
     '[Mailbox][API] check that the system should reject Forward (ship) on a covered mail item with 422, not 500 (PSM-12819)'),
    ('DR-PSM-12834', 'PSM-12834', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][API] check that the system should reject Rescan on a covered mail item with 422 code 9499 (PSM-12834)'),
    ('DR-PSM-12808', 'PSM-12808', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][Functional] check that user should star a covered mail item (by design after the 2026-11-26 rule update, PSM-12808)'),
    ('DR-PSM-12809', 'PSM-12809', 'PSM-12734', 'Mailbox - Covered Items / Restricted Operations (PSM-12734)', 'Medium',
     '[Mailbox][API] check that the system should accept Move to folder for a covered mail item (by design after the 2026-11-26 rule update, PSM-12809)'),
]

# Keys of cases renamed after the push (sequential Zephyr numbering, checked against neighbours and test/psm-12734/00-common.md).
KEY_FIX = {
    ('PSM-12534', 'TC-05'): 'PSM-T38276', ('PSM-12534', 'TC-10'): 'PSM-T38281', ('PSM-12534', 'TC-15'): 'PSM-T38286',
    ('PSM-12534', 'TC-31'): 'PSM-T38302', ('PSM-12534', 'TC-57'): 'PSM-T38329', ('PSM-12534', 'TC-58'): 'PSM-T38330',
    ('PSM-12534', 'TC-59'): 'PSM-T38331', ('PSM-12534', 'TC-60'): 'PSM-T38332',
    ('PSM-12734', 'TC-09'): 'PSM-T38416', ('PSM-12734', 'TC-16'): 'PSM-T38423', ('PSM-12734', 'TC-24'): 'PSM-T38431',
    ('PSM-12734', 'TC-25'): 'PSM-T38432', ('PSM-12734', 'TC-27'): 'PSM-T38434', ('PSM-12734', 'TC-28'): 'PSM-T38435',
    ('PSM-12734', 'TC-30'): 'PSM-T38437', ('PSM-12734', 'TC-43'): 'PSM-T38450', ('PSM-12734', 'TC-46'): 'PSM-T38453',
    ('PSM-12734', 'TC-47'): 'PSM-T38455', ('PSM-12734', 'TC-58'): 'PSM-T38466', ('PSM-12734', 'TC-68'): 'PSM-T38476',
    ('PSM-12734', 'TC-77'): 'PSM-T38485', ('PSM-12734', 'TC-78'): 'PSM-T38486',
    ('PSM-12561', 'TC-07'): 'PSM-T38898', ('PSM-12561', 'TC-13'): 'PSM-T38904',
}


def norm(s):
    return re.sub(r'\s+', ' ', s or '').strip().lower()


def main(out):
    log = json.load(open('zephyr/zephyr-log.json', encoding='utf-8'))
    name2key, last = {}, {}
    for e in log:
        if e.get('action') == 'push':
            for c in e.get('created') or []:
                name2key.setdefault((e['story'], norm(c['name'])), c['key'])
        elif e.get('action') == 'results':
            for r in e.get('results') or []:
                last[r['key']] = {'Pass': 'Passed', 'Fail': 'Failed', 'Blocked': 'Blocked'}.get(r['status'], r['status'])

    pulled = {}  # optional key map from Zephyr pulls: scratch/<story>.keys.json {id: key}
    for f in glob.glob(os.path.join(os.environ.get('REG_KEYMAP_DIR', '.'), 'keys-*.json')):
        pulled.update({tuple(k.split('|')): v for k, v in json.load(open(f, encoding='utf-8')).items()})

    tcs, seen = [], set()
    for st, (sprint, module, _) in STORIES.items():
        for f in sorted(glob.glob(f'releases/R94/{sprint}/{st} */02_Test-Cases/*_cases*.json')):
            d = json.load(open(f, encoding='utf-8'))
            cases = d if isinstance(d, list) else d.get('cases') or d.get('test_cases')
            for c in cases:
                if (st, c['id']) in seen:
                    continue
                seen.add((st, c['id']))
                key = c.get('key') or c.get('zephyrKey') or name2key.get((st, norm(c['title']))) or pulled.get((st, c['id'])) or KEY_FIX.get((st, c['id']))
                pr = {'Normal': 'Medium'}.get(c.get('priority'), c.get('priority'))
                typ = c.get('type') or ''
                core = c['id'] in CORE.get(st, [])
                if typ in ('DB', 'Performance'):
                    impact, reason = 'none', f'{typ} case: run only when explicitly requested (CLAUDE.md)'
                    core = False
                elif (st, c['id']) in NATIVE_APP:
                    impact, reason = 'none', 'Native iOS/Android app case: not part of the Beta web regression (BrowserStack run on request)'
                    core = False
                elif pr == 'High' or core:
                    impact, reason = 'direct', AREA_REASON[st]
                else:
                    impact, reason = 'none', f'{pr} priority: outside the agreed depth (Smoke + DR + High)'
                tcs.append({
                    'key': key or f'{st}:{c["id"]}', 'title': f'{c["id"]} {c["title"]}', 'module': module,
                    'priority': pr, 'labels': c.get('labels') if isinstance(c.get('labels'), str) else ', '.join(c.get('labels') or []),
                    'core': core, 'automated': False, 'defects': 0, 'last_result': last.get(key),
                    'impact': impact, 'reason': reason, 'story': st, 'tc_id': c['id'],
                })

    for key, bug, story, module, pr, title in DR:
        tcs.append({'key': key, 'title': title, 'module': module, 'priority': pr, 'labels': 'Defect Regression',
                    'core': False, 'automated': False, 'defects': 1, 'defect_regression': True, 'source_bug': bug,
                    'impact': 'direct', 'reason': f'Fixed bug {bug} re-check', 'story': story})

    # Previous catalog (R94 S1): carried for continuity, not in this scope.
    prev = json.load(open('releases/R94/R94 S1/00_Sprint-Reports/09_Regression/regression-catalog.json', encoding='utf-8'))
    for c in prev['test_cases']:
        t = dict(c)
        t.update(impact='none', defects=0, core=False, core_prev=bool(c.get('core')),
                 reason='R94 S1 story, out of the agreed R94 S2/S3 scope (note: PSM-12823 regroups recipients in the assign screens)')
        t.pop('history', None)
        tcs.append(t)

    suite = {
        'release': 'R94 S2 + R94 S3 - Beta (smoke + defect regression + High)',
        'project': 'PSM',
        'scope': [{'key': k, 'summary': v[2], 'type': 'Story' if k != 'PSM-12561' else 'Customer FeedBack', 'components': [v[1]]} for k, v in STORIES.items()]
                 + [{'key': b[1], 'summary': b[5][b[5].index('check that'):], 'type': 'Bug', 'components': [b[3]]} for b in DR],
        'changed_areas': [
            {'area': 'Operator - Close Account / Preserve Items', 'kind': 'direct', 'evidence': 'PSM-12534 (operator close / close request keeps items), PSM-12525 (Manager close, Mona)'},
            {'area': 'Operator - Reports > Closed Accounts', 'kind': 'direct', 'evidence': 'PSM-12707 rows for deactivated/unsubscribed subscriptions, counts, Discard'},
            {'area': 'Operator - Assign Mail / Upload', 'kind': 'integration', 'evidence': 'PSM-12698 (Mona) includes deactivated-subscription recipients; PSM-12761/12762 fixed; PSM-12823 (In Testing) groups recipients by status'},
            {'area': 'Mailbox - Covered Items / Restricted Operations', 'kind': 'direct', 'evidence': 'PSM-12734 + 12 fixed API bugs (422 code 9499)'},
            {'area': 'Mailbox - Storage Fees / Billing', 'kind': 'direct', 'evidence': 'PSM-12725 storage from reactivation date, PSM-12635 fixed, PSM-12716 received-mail fees (Mona)'},
            {'area': 'Notifications (push / email)', 'kind': 'shared', 'evidence': 'PSM-12552 AI summary push removed, PSM-12743 suppression for closed subscriptions (Mona), PSM-12821/12822 email redesign (in progress)'},
            {'area': 'Mailbox - Registered Agent', 'kind': 'direct', 'evidence': 'PSM-12561 brand support email'},
            {'area': 'Operator - Settings > Mailbox Settings', 'kind': 'direct', 'evidence': 'PSM-12773 next available number'},
            {'area': 'Operator - Customer Details', 'kind': 'direct', 'evidence': 'PSM-12791 printer icon removed'},
        ],
        'minutes_per_manual_tc': 10,
        'module_dependencies': {
            'Operator - Close Account / Preserve Items': ['Operator - Reports > Closed Accounts', 'Mailbox - Covered Items / Restricted Operations', 'Mailbox - Storage Fees / Billing'],
            'Operator - Assign Mail / Upload': ['Operator - Reports > Closed Accounts', 'Notifications (push / email)', 'Mailbox - Covered Items / Restricted Operations'],
            'Mailbox - Covered Items / Restricted Operations': ['Mailbox - Storage Fees / Billing', 'Operator - Reports > Closed Accounts'],
            'Operator - Settings > Mailbox Settings': ['Operator - Customer Details'],
        },
        'test_cases': tcs,
    }
    json.dump(suite, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    sel = [t for t in tcs if t['impact'] != 'none' or t.get('core')]
    print(f'{len(tcs)} cases, selected {len(sel)}, core {sum(1 for t in tcs if t.get("core"))}, DR {len(DR)}, '
          f'missing keys {sum(1 for t in tcs if ":" in str(t["key"]))}')


if __name__ == '__main__':
    main(sys.argv[1])
